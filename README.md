# Project carpintería Manualidades el Arca 

## Purpose
To give a plattform for a easier promotion and expand the number of available clients for the local business of "Carpintería Manualidades el Arca"
The strongest points of the site will be:

- Have a catalog to show possible works the client can ask or where the administrator can modify the available products they have and the possible combinations they can create.

- Have a platform where the seller can check the full process of the sell, from the initial chat to get a full quote to the notification to the user when the process has been finished.
 
- Have a space for the client to personalize the product and narrow the alternatives the user can ask for their product.


### functional and not functional requirements

#### Functional
1. The system requires a login and be able to create a new account.
2. Recover account section.
3. Landing static page to show the user a brief presentation of the business and what can the user get.
4. Dynamic section where the user can browse and add products to their "wishlist" to ask for a further quote.
5. Quote personalization of the products, add quote details like 
 - number of elements
 - if each element has different details like colors, name or images
 - description of each element or of the whole quote. 
6. PDF generation of how much the quote would be, number of products, notes and delivery time. Needs the logo of the business.
7. A section where the user can send messages:
- Changes to the quote (add more elements, change colors, names or images, materials, closer delivery time)
8. Review section to let the user leave comments and images of the product they recieved.

9. Orders with more than 2 weeks without

#### No Functional
1. The technologies to develop this project are:
- NestJs for Backend
- React for front end
- PostgreSQL as the database
- S3 like techonology for image storage of the products


### Entities
- users: Refers to the user that can use the platform.
    - id
    - email: varchar
    - password: varchar
    - name: varchar
    - phone: varchar
    - created_at: timestamp
    - updated_at: timestamp

- password_reset_tokens
    - token: varchar
    - user_id: int
    - expires_at: timestamp
    - created_at: timestamp


- user_roles
    - user_id: foreign key (users.id)
    - role_id: foreign key (roles.id)

- roles (catalog)
    values:
        id: int
        name: varchar
    catalog:
        - Client: generates orders, adds descriptions and sends payments updates
        - Administrator: can modify the products catalog, remove elements
        - Seller: get client information for contact, update order status, generate quote for client.
        - tester: combination of all roles

- permissions (catalog)
    values:
            id: int
            name: varchar
    catalog:
        - crud available products: for administrators
        - generate order: for clients after adding products
        - manage orders: for sellers

- role_permissions
    - role_id: foreign key (roles.id)
    - permission_id: foreign key (permissions.id)

- orders
    - id: number
    - name: varchar
    - cover_media_id: nullable foreign key (media.id)
    - status_id: foreign key (order_statuses.id)
    - total_paid: int
    - final_price: int
    - client_id: foreign key (users.id)
    - seller_id: foreign key (users.id)
    - estimated_delivery_date: timestamp
    - delivery_date: timestamp
    - notes: varchar
    - minimum_payment: int
    - can_share: bool
    - cancellation_reason: nullable text

- order_statuses (catalog)
    values:
        id: int
        name: varchar
    catalog:
    - draft
    - generated
    - quoted
    - accepted
    - in process 
    - pending change
    - cancelled
    - done
    - reviewed

- payment_statuses (catalog)
    values:
        id: int
        name: varchar
    catalog:
        - approved
        - rejected
        - pending to approve

- payments
    - id: int
    - order_id: foreign key (orders.id)
    - amount: int
    - proof_media_id: nullable foreign key (media.id)
    - status_id: foreign key (payment_statuses.id)

- products
    - id: int primary key
    - category_id: required foreign key (categories.id)
    - name: varchar
    - dimensions: json
    - minimum_quantity: int
    - description: varchar
    - base_price: int
    - active: bool

- categories
    - id: int primary key
    - name: varchar
    - slug: unique varchar
    - created_at: timestamp
    - updated_at: timestamp

- media
    - id: int primary key
    - bucket: varchar
    - object_key: varchar
    - content_type: varchar
    - size_bytes: bigint
    - original_filename: varchar
    - width: nullable int in pixels
    - height: nullable int in pixels
    - created_at: timestamp
    - unique (bucket, object_key)

- product_images
    - id: int primary key
    - product_id: foreign key (products.id)
    - media_id: foreign key (media.id)
    - sort_order: int
    - alt_text: nullable varchar
    - unique (product_id, sort_order)

- product_materials
    - material_id: foreign key (materials.id)
    - product_id: foreign key (products.id)

- materials (catalog)
    - values:
        - id: int
        - name: varchar
    - catalog:
        - mdf
        - pino
        - etc

- product_tags
    - tag_id: foreign key (tags.id)
    - product_id: foreign key (products.id)
    - primary key (product_id, tag_id)

- tags
    - id: int primary key
    - name: varchar
    - slug: unique varchar
    - active: boolean
    - created_at: timestamp
    - updated_at: timestamp

- order_items
    - order_id: foreign key (orders.id)
    - product_id: foreign key (products.id)
    - id (maybe we can have multiple products but with different descriptions, colors or texts): int
    - description: varchar
    - customizations (search for an front end engine to design easily some products): color, size, pattern, etc.: JSON
    - unit_final_price: int
    - quantity: int

- order_item_attachments
    - order_item_id: foreign key (order_items.id)
    - media_id: foreign key (media.id)
    - uploaded_by_user_id: foreign key (users.id)
    - created_at: timestamp
    - primary key (order_item_id, media_id)

- order_messages
    - id: int primary key
    - order_id: foreign key (orders.id)
    - sender_id: foreign key (users.id)
    - body: text
    - created_at: timestamp

- reviews
    - id: int primary key
    - order_id: unique foreign key (orders.id)
    - body: text
    - created_at: timestamp
    - updated_at: timestamp

- review_media
    - review_id: foreign key (reviews.id)
    - media_id: foreign key (media.id)
    - primary key (review_id, media_id)

- quotes
    - id: int primary key
    - order_id: foreign key (orders.id)
    - seller_id: foreign key (users.id)
    - version: int
    - total_price: int
    - minimum_payment: int
    - notes: nullable text
    - estimated_delivery_date: nullable timestamp
    - pdf_media_id: nullable foreign key (media.id)
    - created_at: timestamp
    - accepted_at: nullable timestamp
    - unique (order_id, version)

- quote_items
    - id: int primary key
    - quote_id: foreign key (quotes.id)
    - product_name: varchar copied from the product at quote time
    - description: text
    - customizations: json
    - quantity: int
    - unit_price: int

Quote items capture the details sent to the customer so later order edits do not change earlier quotes.
    
### Processes

#### User
1. Create user
2. Delete user
3. Update password and contact info
4. Login
5. Create work
6. Accept quote
6. Upload payment
7. Send review

#### Administrator
1. Create product
2. Deactivate product
3. Modify product

#### Seller
1. Generate quote
2. Accept payments
3. Update work status


### Screens

1. Login
2. Recover password
3. User information (form to update)
4. landing page
5. catalog section
    - for users: 
        - add / remove from sketch
    - for administrators:
        - deactivate products
        - add products
6. my works
    - for users:
        - see all works ongoing, statuses and details
    - for sellers:
        - generate quotes
        - approve payments
        - move status of a work
7. product customization
    - add quantity of a product
    - set pattern they want on the product
    - select material for the product
    - duplicate product to customize
8.

Pending of design.
- user: add in the nav bar a user icon with a dropdown as a dialog bubble to:
    - see the user basic information like username and number of works in progress, also a configuration button.
    - options to sign in or sign up in case the user login process hasn't been done.
- login: add a login section with a two section, on the left the name of the page "WoodCraft Workshop" with a small subtitle down like "we bring your house to live and your celebrations.unforgettable" and a image of a woodwork. On the right the login form with the username and the password, the login button and the option to go to the forgot password section.
- recover password step1: set the email form input and the send button to fire the recovery password mechanism.
- recover password step2: put the two fields to set the password and confirm password to finish the recovery password section.
- my works: add a page for the user where it's a list of the different orders he has, each element of the list must have:
    - image of the order
    - number of order
    - cost of the order (if has)
    - payed amount of the order
    - status of the order (draft, advance pending, on going, done, delivered)
 And a button to see the details of the order

- order detail: show the information of the my works section in the upper part and a list of all the products with the image, the reference image, the client description of what he wants, the quantity of how many objects an option to modify the order, to cancel the order and to put new comments on the whole order and a button to download the quote made by the seller.


### Use cases
1. Login 
    - auth error
    - auth succeded
    - back end down (error 500)
2. sign up
    case:
        - invalid email / password
        - email already registered
    rules:
        - password must be at least 10 characters
        - just one email can be on the system
3. recovery password:
    case:
        - no email in DB
        - send email, normal process
        - token expired
        - invalid token
        - invalid password format
        - update password
    rules:
        - only send email on accounts in the DB

4. administrator managing products:
    - add product:
        - form complete
        - form incomplete
        - form with errors:
            - image size exceeds 10MB
            - negative values in dimensions
            - negative values in quantity
            - negative values in base_price
    - remove product:
        - product removed
        - product is in order (adminsitrator only can deactivate)

5. user adding products to sketch order:
    - add item
    - increase item quantity
    - remove item
    - create order
    - filter products

6. Edit order:
    - add item image_reference
    - add item customizations
    - add order description
    - request for change
    - upload payment
    - cancel order

7. seller managing orders:
    - list orders pending
    - filter orders
    - approve payments
    - move state of order
        - one seller only can move from the quoted to the accepted if the minimum_payment has been reached.
    - cancel orders (must put a reason)

## States

### User


## Contract

This section explains what are we going to ask from the backend and expected response: 

### Products

```
url: v1/products?page={page}&category={category}&price={price}&tag={tag}&tag={tag}&query={query}

response: {
    items: [
        id: number
        name: string
        dimensions: { // the measures are in cm
            width: number
            height: number
            depth?: number
        }
        minimumQuantity: number
        description: string
        basePrice: number
        active: boolean
        tags: [{
            id: number;
            name: string;
            slug?: string;
            active?: boolean;
            createdAt?: Timestamp;
            updatedAt?: Timestamp;
        }],
        images: [{
            url: string
            name: string
            width?: number
            height?: number
        }],
        category : {
            name: string,
            id: number
        }
    ],
    totalPages: number,
    page: number
    

}

Example: 

{
    items: [
        id: 1,
        name: "closet",
        dimensions: {
            width: 10,
            height: 10,
            depth?: 10,
        },
        minimumQuantity: 1,
        description: "closet para ropa",
        basePrice: 2500,
        active: true,
        category : {
            name: "muebles",
            id: 1
        },
        tags: [
            {
                id: 1,
                name: "estante",
                slug?: "estante",
                active?: true,
            },
            {
                id: 1,
                name: "para el cuarto",
                slug?: "for-room",
                active?: true,
            }
        ],
        images: [
            {
                "url":"/images/creation1.jpg", "name":"test1",
                "width": 500,
                "height": 700
            },
            {
                "url":"/images/creation1.jpg", "name":"test1",
                "width": 500,
                "height": 700
            },
            {
                "url":"/images/creation1.jpg", "name":"test1",
                "width": 500,
                "height": 700
            },
        ]
    ],
    totalPages: number,
    page: number

}




```


## TODO future features
- concurrency change on products values
- i18n changes



        
