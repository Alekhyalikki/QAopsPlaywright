
// @ts-check
import { defineConfig, devices } from '@playwright/test';

const reportFolder =
    process.env.PLAYWRIGHT_REPORT_DIR || 'playwright-report/multibrowser';

const resultsFolder =
    process.env.PLAYWRIGHT_RESULTS_DIR || 'test-results/multibrowser';

export default defineConfig({

    // Test configuration
    testDir: './tests',

    outputDir: `${resultsFolder}/artifacts`,

    timeout: 30 * 1000,

    expect: {
        timeout: 12000,
    },

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : 3,

    // HTML and JUnit reports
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
            name: 'chrome',
            use: {
                browserName: 'chromium',
                headless: true,
            },
        },
        {
            name: 'safari',
            use: {
                browserName: 'webkit',
                headless: true,
                ...devices['Galaxy A55'],
            },
        },
        {
            name: 'firefox',
            use: {
                browserName: 'firefox',
                headless: true,
                ignoreHTTPSErrors: true,
                permissions: ['geolocation'],
            },
        },
    ],
});
