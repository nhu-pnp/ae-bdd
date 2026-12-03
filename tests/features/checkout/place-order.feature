@ORD-001
Feature: Place order
  # Squash TM test case 198 - each step below matches step 1-9 in Squash.

  @TC-SQUASH-198 @regression
  Scenario: Verify registered user can place an order
    Given a registered user is logged in
    And cart contains "Blue Top"
    When user opens the Cart page and clicks Proceed To Checkout
    Then Address Details and Review Your Order are displayed
    And Review Your Order contains "Blue Top"
    When user enters a comment and clicks Place Order
    And user enters Name on Card, Card Number, CVC, Expiration month and year with test data
    And user clicks Pay and Confirm Order
    Then "ORDER PLACED!" and the order success message are displayed
