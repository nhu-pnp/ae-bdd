@CART-003
Feature: Remove product from cart
  # Squash TM test case 191 - each step below matches step 1-5 in Squash.

  @TC-SQUASH-191 @regression
  Scenario: Verify product can be removed from cart
    Given cart contains "Blue Top" and "Men Tshirt"
    And user is on the Cart page
    When user clicks the X button of "Men Tshirt"
    Then "Men Tshirt" is removed from the cart
    And "Blue Top" is still in the cart
