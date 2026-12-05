Feature: Ecommerce validations
    @Regression
    Scenario: Placing an order
        Given I login to the website with user credentials "alekhyajagillapuramm4@gmail.com" and "Alekhya@12345"
        When I select "ZARA COAT 3" product and add it to the cart
        When I enter all the required details and checkout the product
        Then the product must be placed and visible on the order history page
    @Regression
    Scenario Outline: Scenario Outline name: Validating errors
        Given Login to an Ecommerce2 website and login with "<userName>" and "<password>"
        When Verify Incorrect user details error message must be displayed
        Examples:
            | userName | password  |
            | Rahul    | learn     |
            | Alekhya  | Alooooooo |
