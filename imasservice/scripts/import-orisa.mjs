import fs from 'node:fs/promises';
import path from 'node:path';

const projectRoot = process.cwd();
const sourceRoot = path.join('C:', 'Imas_services_project', 'Orisa_v1.1.0_Unzip-First', '2.Orisa_development');
const viewsRoot = path.join(sourceRoot, 'src', 'views');
const assetsSource = path.join(sourceRoot, 'src', 'assets');
const assetsTarget = path.join(projectRoot, 'public', 'orisa', 'assets');
const pagesSource = path.join(viewsRoot, 'pages');
const pagesTarget = path.join(projectRoot, 'resources', 'js', 'Pages', 'Orisa');
const routesTarget = path.join(projectRoot, 'routes', 'orisa.php');

const pageFiles = (await fs.readdir(pagesSource)).filter((file) => file.endsWith('.html')).sort();

function pascalCaseFromSlug(slug) {
    return slug
        .split(/[^a-zA-Z0-9]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');
}

function componentNameForFile(file) {
    const slug = file.replace(/\.html$/, '');
    return slug === 'index' ? 'Index' : pascalCaseFromSlug(slug);
}

async function ensureDir(dir) {
    await fs.mkdir(dir, { recursive: true });
}

function parseSourceObjectLiteral(source) {
    return Function(`"use strict"; return (${source});`)();
}

async function resolveIncludes(filePath) {
    let content = await fs.readFile(filePath, 'utf8');
    const includeRegex = /@@include\((["'])(.+?)\1(?:,\s*(\{[\s\S]*?\}))?\)/g;
    const loopRegex = /@@loop\((["'])(.+?)\1,\s*(\[[\s\S]*?\])\s*\)/g;

    const matches = [...content.matchAll(includeRegex)];
    for (const match of matches) {
        const includePath = path.resolve(path.dirname(filePath), match[2]);
        let included = await resolveIncludes(includePath);
        const rawData = match[3];

        if (rawData) {
            const titleMatch = rawData.match(/"title"\s*:\s*"([^"]*)"/);
            if (titleMatch) {
                included = included.replace(/@@title/g, titleMatch[1]);
            }
        }

        content = content.replace(match[0], included);
    }

    const loopMatches = [...content.matchAll(loopRegex)];
    for (const match of loopMatches) {
        const loopTemplatePath = path.resolve(path.dirname(filePath), match[2]);
        const loopTemplate = await resolveIncludes(loopTemplatePath);
        const items = parseSourceObjectLiteral(match[3]);

        const rendered = items
            .map((item) => {
                let entry = loopTemplate;

                for (const [key, value] of Object.entries(item)) {
                    const safeValue = String(value);
                    entry = entry.replace(new RegExp(`@@${key}`, 'g'), safeValue);
                }

                return entry.replace(/@@[a-zA-Z0-9_-]+/g, '');
            })
            .join('');

        content = content.replace(match[0], rendered);
    }

    return content;
}

function extractMeta(html) {
    const htmlTagMatch = html.match(/<html[^>]*lang="([^"]+)"[^>]*data-bs-theme="([^"]+)"[^>]*>/i)
        || html.match(/<html[^>]*data-bs-theme="([^"]+)"[^>]*lang="([^"]+)"[^>]*>/i);
    const bodyClassMatch = html.match(/<body[^>]*class="([^"]*)"[^>]*>/i);
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);

    let lang = 'en';
    let theme = 'light';

    if (htmlTagMatch) {
        if (htmlTagMatch.length === 3 && htmlTagMatch[0].includes('lang=')) {
            lang = htmlTagMatch[1];
            theme = htmlTagMatch[2];
        } else if (htmlTagMatch.length === 3) {
            theme = htmlTagMatch[1];
            lang = htmlTagMatch[2];
        }
    }

    return {
        lang,
        theme,
        bodyClass: bodyClassMatch?.[1] ?? '',
        title: (titleMatch?.[1] ?? 'Orisa').replace(/&amp;/g, '&').trim(),
    };
}

function extractBodyInner(html) {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (!bodyMatch) {
        throw new Error('Unable to locate <body> in source page.');
    }

    return bodyMatch[1]
        .replace(/@@[a-zA-Z0-9_-]+/g, '')
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .trim();
}

function rewriteAssetPaths(html) {
    return html
        .replace(/=\s*["']\s*assets\//g, (match) => match.replace(/assets\//, '/orisa/assets/'))
        .replace(/(["'(=])\s*assets\//g, (_, prefix) => `${prefix}/orisa/assets/`)
        .replace(/url\(\s*assets\//g, 'url(/orisa/assets/')
        .replace(/url\(\s*['"]\s*assets\//g, (match) => match.replace(/assets\//, '/orisa/assets/'));
}

function rewriteLinks(html) {
    return html.replace(/href="([^"]+\.html)"/g, (_, href) => {
        const file = path.basename(href, '.html');
        const target = file === 'index' ? '/' : `/${file}`;
        return `href="${target}"`;
    });
}

function buildVueSfc({ title, theme, bodyClass, lang, body }) {
    return `<template>
${body}
</template>

<script setup>
import { Head } from '@inertiajs/vue3';
import OrisaLayout from '@/Layouts/OrisaLayout.vue';
import { useOrisaPage } from '@/composables/useOrisaPage';

defineOptions({
    layout: OrisaLayout,
});

useOrisaPage({
    theme: ${JSON.stringify(theme)},
    bodyClass: ${JSON.stringify(bodyClass)},
    lang: ${JSON.stringify(lang)},
});
</script>
`;
}

function injectHead(template, title) {
    return template.replace(
        '<template>\n',
        `<template>\n  <Head title=${JSON.stringify(title)} />\n`,
    );
}

async function generatePages() {
    await ensureDir(pagesTarget);

    const routeEntries = [];

    for (const file of pageFiles) {
        const sourceFile = path.join(pagesSource, file);
        const resolved = await resolveIncludes(sourceFile);
        const meta = extractMeta(resolved);
        const body = rewriteLinks(rewriteAssetPaths(extractBodyInner(resolved)));
        const componentName = componentNameForFile(file);
        const routePath = file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`;

        let vueContent = buildVueSfc({ ...meta, body });
        vueContent = injectHead(vueContent, meta.title);

        await fs.writeFile(path.join(pagesTarget, `${componentName}.vue`), vueContent, 'utf8');

        routeEntries.push({
            path: routePath,
            component: `Orisa/${componentName}`,
            name: `orisa.${file.replace(/\.html$/, '').replace(/[^a-zA-Z0-9]+/g, '.')}`,
        });
    }

    return routeEntries;
}

async function generateRoutes(routeEntries) {
    const lines = [
        '<?php',
        '',
        'use Illuminate\\Support\\Facades\\Route;',
        'use Inertia\\Inertia;',
        '',
    ];

    for (const entry of routeEntries) {
        lines.push(
            `Route::get('${entry.path}', fn () => Inertia::render('${entry.component}'))->name('${entry.name}');`,
        );
    }

    lines.push('');
    await fs.writeFile(routesTarget, lines.join('\n'), 'utf8');
}

async function main() {
    await ensureDir(path.dirname(assetsTarget));
    await fs.rm(assetsTarget, { recursive: true, force: true });
    await fs.cp(assetsSource, assetsTarget, { recursive: true });

    const routeEntries = await generatePages();
    await generateRoutes(routeEntries);

    console.log(`Imported ${routeEntries.length} Orisa pages and copied assets.`);
}

await main();
