describe('homepage loading success', () => {
  it('should successfully load with the logo, navigation menu and signup link being visible', () => {
    cy.visit('https://automationexercise.com')

    cy.get('.logo img').should('be.visible')

    cy.get('.shop-menu').should('be.visible')

    cy.contains('Signup').should('be.visible')
  })
})

describe ('Registration of a new user', () => {
    it ('should visit the website and enable user to create and delete account', () => {
        cy.visit('https://automationexercise.com')

        const email = 'shiko072026@gmail.com'

        cy.contains('Signup').click()

        cy.get('input[name="name"]').type('Shiko Automate')
        cy.get('.signup-form input[type="email"]').type(email)
        cy.get('.signup-form button').click()

        cy.get('#id_gender2').check()
        cy.get('#password').type('password123!')
        
        cy.get('#days').select('10')
        cy.get('#months').select('January')
        cy.get('#years').select('2003')

        cy.get('#first_name').type('Shiko')
        cy.get('#last_name').type('Automate')
        cy.get('#address1').type('123 Nairobi Highway')
        cy.get('#country').select('United States')
        cy.get('#state').type('Nairobi')
        cy.get('#city').type('Nairobi')
        cy.get('#zipcode').type('00100')
        cy.get('#mobile_number').type('0712345678')

        cy.contains('Create Account').click()

        cy.contains('Account Created!').should('be.visible')
        cy.contains('Continue').click()

        cy.contains('Delete Account').click()
        cy.contains('Account Deleted!').should('be.visible')
        cy.contains('Continue').click()
    })
})

describe('User can login in with valid credentials', () => {
    it('should enable user log in with valid email and password and user get redirected to login page', () => {
        cy.visit('https://automationexercise.com')

        cy.contains('Signup / Login').click()

        cy.get('.login-form input[type="email"]').type('shikoautomate@gmail.com')
        cy.get('.login-form input[type="password"]').type('password123!')
        cy.get('.login-form button').click()

        cy.contains('Logged in as Shiko Automate').should('be.visible')

        cy.contains('Logout').click()
        cy.url().should('include', '/login')
    })
})


describe('User can login in with invalid credentials', () => {
    it('should show an error message when logging in with invalid credentials', () => {
        cy.visit('https://automationexercise.com')

        cy.contains('Signup').click()

        cy.get('.login-form input[type="email"]').type('wrongemail@test.com')
        cy.get('.login-form input[type="password"]').type('wrongpassword123')
        cy.get('.login-form button').click()

        cy.contains('Your email or password is incorrect!').should('be.visible')
    })
})



describe('user can search for a product', () => {
    it('should load the product page and searched products are displayed', () => {
        cy.visit('https://automationexercise.com')

        cy.contains('Products').click()

        cy.url().should('include', '/products')
        cy.contains('All Products').should('be.visible')

        cy.get('#search_product').type('dress')
        
       
        cy.get('#submit_search').click()

        cy.contains('Searched Products').should('be.visible')
        cy.get('.features_items').should('contain', 'Dress')
    })
})


describe('user is able to view product details', ()=>{
    it('should display full product information',()=>{
        cy.visit('https://automationexercise.com')

        cy.contains('Products').click()

        cy.get('.choose a').first().click()

        cy.get('.product-information h2').should('be.visible')
        
        cy.get('.product-information p').contains('Category:').should('be.visible')

        cy.get('.product-information span span').should('be.visible')

        cy.get('.product-information p').contains('Availability:').should('be.visible')

        cy.get('.product-information p').contains('Condition:').should('be.visible')
        
    })
})

describe('Add Product to Cart', () => {
    it('should add item and load cart page', () => {
        cy.visit('https://automationexercise.com')
        cy.contains('Products').click()
        cy.get('.add-to-cart').first().click()
        cy.contains('View Cart').click()
        
        cy.get('#cart_info_table').should('be.visible')
    })
})

describe('Remove Product From Cart', () => {
    it('should add a product and then remove it successfully', () => {
        cy.visit('https://automationexercise.com')
        
        cy.contains('Products').click()
        cy.get('.add-to-cart').first().click()
        cy.contains('View Cart').click()
        
        cy.get('.cart_quantity_delete').click()
        cy.get('#cart_info_table').should('not.exist')
    })
})

describe('submit contact us form', () => {
    it('should fill out and submit the contact form successfully', () => {
        cy.visit('https://automationexercise.com')
        
        cy.contains('Contact us').click()

        cy.on('window:confirm', (text) => {
            expect(text).to.contains('Press OK to proceed')
            return true
        })

        cy.get('input[name="name"]').type('Shiko Tester')
        cy.get('input[name="email"]').type('shiko@test.com')
        cy.get('input[name="subject"]').type('Help Request')
        cy.get('textarea[name="message"]').type('This is a basic automated test message.')
        cy.get('input[name="upload_file"]').selectFile('cypress/fixtures/example.json')
        
        cy.get('input[name="submit"]').click()
        cy.get('.status').should('contain', 'Success!')
    })
})

//challenge questions
//Challenge 1: Add Multiple Products
describe('Add Multiple Products', () => {
    it('should add 2 separate products to the cart and verify both exist', () => {
        cy.visit('https://automationexercise.com')
        cy.contains('Products').click()

        cy.get('.add-to-cart').eq(0).click()
        cy.contains('Continue Shopping').click()

        cy.get('.add-to-cart').eq(2).click()
        cy.contains('u', 'View Cart').click()

        cy.get('#cart_info_table tbody tr').should('have.length', 2)
    })
})

//Challenge 2: Verify Product Quantity
describe('Challenge 2: Verify Product Quantity', () => {
    it('should change product quantity to 3, add to cart, and verify in checkout', () => {
        cy.visit('https://automationexercise.com')
        cy.contains('Products').click()
        cy.get('.choose a').first().click()

        cy.get('#quantity').clear().type('3')
        cy.get('button').contains('Add to cart').click()
        cy.contains('u', 'View Cart').click()

        cy.get('.cart_quantity button').should('have.text', '3')
    })
})



