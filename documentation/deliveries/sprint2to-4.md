# El arca second delivery:

## Main
Here we want to add the second layer of the project by adding sessions for admins, 1 to 1 catalog creation and massive interaction to upload multiple products.

### Security / user admins Sprint 2
        - add cors to only access from client and backend
        - add sessions to logged users:
            - user sends POST v1/auth/ with user_id and user_pass
            - add login interactivity
            - add session on cookie ?
            - create the react context to hold the session on memory ? (how do we check if the user is auth or not)
            - logout service:
                - send POST /v1/auth/sign-out -> remove the token and destroy the cookie

            - flow: 
                - login:
                    - user sends form to POST /v1/auth -> return session
                    - system stores the session to system
                    - show on sections the admin section
                    - 
        - missing tasks:
            - add token table
            - add user table
            - add password reset token
            - add role table
            - add user_role table (isn't better a role_permission or user_permission pattern)
            - add permission table
            - add role_permission table


        - only allow admin users to see crud section
        - add middleware of actions and store in logs
        - add oauth and auth sessions
### Sprint 3 Crud interactivity of products
        - add 1 to 1 Crud of products
            - add modal to create / edit products
                - form of products
                - image visualizer to add modify
                - services flow:
                    CREATE:
                        - POST /api/v1/product -> send base product + category + tags + material and number of images with uuids -> return id and R2 upload permissions
                        - POST /{R2 url} -> upload all images and set the images uploaded
                        - PUT /api/v1/product -> update the uuids (question, how do we make sure the images were uploaded)
                    UPDATE:
                        - PUT /api/v1/product/:id -> send base product + category + tags and number of images with uuids + images to remove -> return id and R2 upload permissions (here we connect and remove R2 images)
                        - POST /{R2 url} -> upload all images and set the images uploaded
                        - PUT /api/v1/product -> update the uuids (question, how do we make sure the images were uploaded)
                    DELETE:
                        - DELETE /api/v1/product/:id -> send id, remove id and dependencies
                        - DELETE /{R2 url}: remove directory of images
            - add modal to create / edit tags
            - add modal to create / edit categories
            missing tasks:
                - add a delete on cascade on product tags
### Sprint 4 Add massive upload of products:
            - flow A:
                - user upload a zip with images and excel of products to R2
                - Express reads this (user sends a signal to take it and read excel)
                - schema validation ussing drizzle and checking of products
                    - save in aux DB table valid registers (isn't better to try to upload them directly wihtout drizzle?) is products + user_task uuid
                - express returns a task id stored in DB (user_task)
                - user waits for a response doing polling every x times of task status
                - schema validation finish so user can check results on errors, download response or upload registers
                - user fetchs result of evaluation (paggination of products via massive_products ?)
                - user accepts (move records from one section to another) and / or edit error records using 1 to 1 version
                - system reads directories of files pending and upload them in R2 for validated records in massive_products
                - create a new user_task for upload task
                - sends a 200 on user polling and closes the task

            - missing tasks:
                - add massive_products aux table
                - add users_task table (for storing user missing tasks)
- small:
    - add dimensions to product cards
    - add more animations on the landing page or a video to the background to add more interactivity