const app = Vue.createApp({
    data() {
        return {
            cart: 0,
            product: 'Coca-Cola',
            description : 'Coca-Cola is a carbonated soft drink manufactured by The Coca-Cola Company.',
            image : 'https://www.1001spirits.com/tuotekuvat/1200x1200/Coca%20Cola%20Classic%2024x0%2C33%20l.png',
            url : 'https://www.coca-cola.com/kh/kh',
            inventory : 10,
            onSale : true,
            inStock : true,
            details : ['500ml', '1.5L', '2L'],
            variant : [
                {id: 1, name: 'Classic',image : 'https://www.1001spirits.com/tuotekuvat/1200x1200/Coca%20Cola%20Classic%2024x0%2C33%20l.png',},
                {id: 2, name: 'Zero Sugar',image:'https://www.coca-cola.com/content/dam/onexp/us/en/brands/coca-cola-zero/en_coca-cola_prod_zero%20sugar%20zero%20caffeine_750x750_v1.jpg'},
                {id: 3, name: 'Diet' ,image:'https://kentstreetcellars.com.au/cdn/shop/files/diet-coke-can_b987ca3b-bed6-49b1-976e-13b9ac3ccb32_1000x1000.png?v=1687839956'}
            ],
            size: ['Small', 'Medium', 'Large'],               
        }
    },
    methods: {
        addToCart() {
            this.cart += 1
        },
        removeFromCart() {
            if(this.cart > 0) {
                this.cart -= 1
            }
        },
        updateImage(variantImage) {
            this.image = variantImage
        }
    }
})