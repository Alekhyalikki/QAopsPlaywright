pipeline {
    agent {
        label 'windows-playwright'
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
            choices: [
                'QA',
                'UAT',
                'E7'
            ],
            description: 'Select Execution Environment'
        )
    }

    environment {
        API_TOKEN = credentials('my-api-token')
    }

    stages {

        stage('Verify Agent') {
            steps {
                echo 'Checking Jenkins Agent details'
                bat 'hostname'
                bat 'whoami'
                bat 'java -version'
            }
        }

        stage('Checkout Code') {
            steps {
                echo 'Fetching code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies'
                bat 'call npm ci'
            }
        }

        stage('Check Jenkins Credentials') {
            steps {
                bat '''
                    if defined API_TOKEN (
                        echo API token is available
                    ) else (
                        echo API token is missing
                        exit /b 1
                    )
                '''
            }
        }

        stage('Select Environment') {
            steps {
                script {
                    if (params.ENVIRONMENT == 'QA') {
                        env.BASE_URL = 'https://qa.example.com'
                    }
                    else if (params.ENVIRONMENT == 'UAT') {
                        env.BASE_URL = 'https://uat.example.com'
                    }
                    else if (params.ENVIRONMENT == 'E7') {
                        env.BASE_URL = 'https://e7.example.com'
                    }
                }

                echo "Selected Environment: ${params.ENVIRONMENT}"
                echo "Base URL: ${env.BASE_URL}"
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                echo "Selected Suite: ${params.TEST_SUITE}"
                echo "Selected Environment: ${params.ENVIRONMENT}"

                bat "call npm run ${params.TEST_SUITE}"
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
            echo 'Pipeline execution completed.'
        }
    }
}
