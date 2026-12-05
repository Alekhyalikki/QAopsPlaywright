Feature: ErrorValidations
Scenario Outline: Scenario Outline name: Validating errors
Given Login to an Ecommerce2 website and login with "<userName>" and "password"
When Verify Incorrect user details error message must be displayed
Examples:
|userName             |Password         |
|Rahul                |learn            |
|Alekhya              |Alooooooo        |
