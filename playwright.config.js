
import { defineConfig, devices } from '@playwright/test';

const reportFolder =
    process.env.PLAYWRIGHT_REPORT_DIR || 'playwright-report';

const resultsFolder =
    process.env.PLAYWRIGHT_RESULTS_DIR || 'test-results';

export default defineConfig({

    testDir: './tests',

    outputDir: `${resultsFolder}/artifacts`,

    timeout: 30000,

    expect: {
        timeout: 12000,
    },

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['list'],

        ['html', {
            outputFolder: reportFolder,
            open: 'never',
        }],

        ['junit', {
            outputFile: `${resultsFolder}/results.xml`,
        }],
    ],

    use: {
        actionTimeout: 10000,
        screenshot: 'retain-on-failure',
        trace: 'retain-on-failure',
        video: 'retain-on-failure',
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
            },
        },
        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
            },
        },
    ],
});
