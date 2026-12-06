@ORD-002
Feature: Verify delivery and billing address
  # Squash TM test case 202 - each step below matches step 1-5 in Squash.

  @TC-SQUASH-202 @regression
  Scenario: Verify delivery and billing address match the registration details
    Given a registered user with a known address is logged in
    And cart contains "Blue Top2"
    When user opens the Cart page and clicks Proceed To Checkout
    Then Your delivery address shows the name, company, address, city, state, zipcode, country and mobile number used at registration
    And Your billing address shows the same information
