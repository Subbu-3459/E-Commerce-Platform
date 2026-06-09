i want to develop this project called  E-Commerce Platform (⭐ Best for learning)

features : 

1.RBAC

2.filters

3.cart functionality

4.mock  payment(no razor, no stripe, only UI mock payment functionality with dummy API)

5.Products(need script for number of faker products data)

6.oreder direct for detailed product page

7.Header with navigation bar (Home, cart, admin, sign-up/sign-in, Brand name)

8.for admin -  financial analytics + profit and products list 

functionality: 

-> login - user and admin login  page and sign up page

admin seed to database
home page - produts should be in categories must should in home navigation bar
cart - added produts, multi selection options and total amount the produts and checkout button
product detail page - show buy option and cart option and produts should be added to cart
admin - full crud opertions on products and financial analytics + profit and products list
User - only Read the produts and cart , buy options

UI
- login -> single card login and sign-up
-> in that card page i want to set login/signup and company name

home page -> global nav bar and (Home, cart, admin, sign-up/sign-in, Brand name) , products category nav bar 
products list must be in 4 for row in large screens and sigle produts for mobile
-> each product card product name, images, rating, price,buy ( redirect to detailed page )and add to cart options

->Detailed page - produts images, description, prices, ratings, buy and add to cart options

-> cart page - produts list with multi select check box and total amount of cart , checkout

->admin - analytics cards and below total products list

Database:
total three tables
user-> username, password, email, role(default user)
cart -> user id, product id 
products -> product id, related to products columns

tech stack:
frontend -> react with fetch API context API
backend -> Java,Spring boot
Database -> postgres SQL with connection string

folder structure:
two folders-> 1. Client -> React forntend modular component based folders structure's
              2.server -> Java MVC patterms modular folder structures


 
