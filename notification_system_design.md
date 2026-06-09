# Notification Prioritization System

## Objective

Identify and display the Top 10 most important notifications from all available notifications.

## Priority Logic

Notifications are assigned weights based on their type:

* Placement = 3
* Result = 2
* Event = 1

Placements are considered most important because they directly impact career opportunities. Results are ranked next, followed by events.

## Recency Logic

More recent notifications receive higher preference compared to older notifications of the same type.

## Ranking Formula

Final Score = Priority Weight + Recency Factor

Notifications are sorted in descending order based on their final score.

## Output

After ranking, the system selects and displays the Top 10 highest-scoring notifications.

Authentication Strategy

The application uses the provided Authorization API to obtain a Bearer token before accessing protected notification endpoints. In a production deployment, token refresh and secure credential storage would be handled automatically to prevent session expiry.