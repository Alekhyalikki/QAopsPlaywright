
@Library('my-shared-library') _

pipeline {
    agent {
        label 'windows-playwright'
    }

    // Overall pipeline timeout
    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: [
                'test',
                'regression',
                'webtests',
                'chrome',
                'CucumberRegression'
            ],
            description: 'Select Playwright Test Suite'
        )

        choice(
            name: 'ENVIRONMENT',
            choices: ['QA', 'UAT', 'E7'],
            description: 'Select Execution Environment'
        )
    }

    environment {
        API_TOKEN = credentials('my-api-token')
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Select Environment') {
            steps {
                script {
                    if (params.ENVIRONMENT == 'QA') {
                        env.BASE_URL = 'https://qa.example.com'
                    } else if (params.ENVIRONMENT == 'UAT') {
                        env.BASE_URL = 'https://uat.example.com'
                    } else if (params.ENVIRONMENT == 'E7') {
                        env.BASE_URL = 'https://e7.example.com'
                    }
                }

                echo "Selected Environment: ${params.ENVIRONMENT}"
                echo "Base URL: ${env.BASE_URL}"
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                // Stage execution timeout
                timeout(time: 20, unit: 'MINUTES') {
                    script {
                        runPlaywright(
                            params.TEST_SUITE,
                            params.ENVIRONMENT
                        )
                    }
                }
            }
        }

        stage('Publish Playwright HTML Report') {
            steps {
                publishHTML([
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright HTML Report',
                    keepAll: true,
                    alwaysLinkToLastBuild: true,
                    allowMissing: false
                ])
            }
        }
    }

    post {
        success {
            echo 'All tests executed successfully!'
        }

        failure {
            echo 'Pipeline execution failed!'
        }

        unstable {
            echo 'Build is unstable!'
        }

        always {
            echo 'Publishing JUnit Test Results...'

            junit(
                testResults: 'test-results/results.xml',
                allowEmptyResults: true
            )

            echo 'Archiving test execution artifacts...'

            archiveArtifacts(
                artifacts: 'playwright-report/**/*,test-results/**/*',
                allowEmptyArchive: true,
                fingerprint: true
            )

            echo 'Pipeline execution completed.'
        }
    }
}
