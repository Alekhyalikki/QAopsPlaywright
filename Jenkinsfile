
pipeline {
    agent any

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
    }

    environment {
        API_TOKEN = credentials('my-api-token')
    }

    stages {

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

        stage('Execute Playwright Tests') {
            steps {
                echo "Selected Suite: ${params.TEST_SUITE}"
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

        
stage('Regression Validation') {
    when {
        expression {
            params.TEST_SUITE == 'regression'
        }
    }
    steps {
        echo 'Regression suite selected!'
        echo 'Executing Regression Validation stage'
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
