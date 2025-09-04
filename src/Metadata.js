
const assetsPath = process.env.PUBLIC_URL + '/assets/images/';



const ProductData=[
    {
       "image": {
            "thumbnail": `${assetsPath}/image-waffle-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-waffle-mobile.jpg`,
            "tablet": `${assetsPath}/image-waffle-tablet.jpg`,
            "desktop": `${assetsPath}/image-waffle-desktop.jpg`
       },
       "name": "Waffle with Berries",
       "category": "Waffle",
       "price": 6.50
    },
    {
        "image": {
            "thumbnail": `${assetsPath}/image-creme-brulee-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-creme-brulee-mobile.jpg`,
            "tablet": `${assetsPath}/image-creme-brulee-tablet.jpg`,
            "desktop": `${assetsPath}/image-creme-brulee-desktop.jpg`,
        },
        "name": "Vanilla Bean Crème Brûlée",
        "category": "Crème Brûlée",
        "price": 7.00
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-macaron-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-macaron-mobile.jpg`,
            "tablet": `${assetsPath}/image-macaron-tablet.jpg`,
            "desktop": `${assetsPath}/image-macaron-desktop.jpg`
        },
        "name": "Macaron Mix of Five",
        "category": "Macaron",
        "price": 8.00
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-tiramisu-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-tiramisu-mobile.jpg`,
            "tablet": `${assetsPath}/image-tiramisu-tablet.jpg`,
            "desktop": `${assetsPath}/image-tiramisu-desktop.jpg`
        },
        "name": "Classic Tiramisu",
        "category": "Tiramisu",
        "price": 5.50
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-baklava-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-baklava-mobile.jpg`,
            "tablet": `${assetsPath}/image-baklava-tablet.jpg`,
            "desktop": `${assetsPath}/image-baklava-desktop.jpg`
        },
        "name": "Pistachio Baklava",
        "category": "Baklava",
        "price": 4.00
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-meringue-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-meringue-mobile.jpg`,
            "tablet": `${assetsPath}/image-meringue-tablet.jpg`,
            "desktop": `${assetsPath}/image-meringue-desktop.jpg`
        },
        "name": "Lemon Meringue Pie",
        "category": "Pie",
        "price": 5.00
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-cake-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-cake-mobile.jpg`,
            "tablet": `${assetsPath}/image-cake-tablet.jpg`,
            "desktop": `${assetsPath}/image-cake-desktop.jpg`
        },
        "name": "Red Velvet Cake",
        "category": "Cake",
        "price": 4.50
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-brownie-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-brownie-mobile.jpg`,
            "tablet": `${assetsPath}/image-brownie-tablet.jpg`,
            "desktop": `${assetsPath}/image-brownie-desktop.jpg`
        },
        "name": "Salted Caramel Brownie",
        "category": "Brownie",
        "price": 4.50
     },
     {
        "image": {
            "thumbnail": `${assetsPath}/image-panna-cotta-thumbnail.jpg`,
            "mobile": `${assetsPath}/image-panna-cotta-mobile.jpg`,
            "tablet": `${assetsPath}/image-panna-cotta-tablet.jpg`,
            "desktop": `${assetsPath}/image-panna-cotta-desktop.jpg`
        },
        "name": "Vanilla Panna Cotta",
        "category": "Panna Cotta",
        "price": 6.50
     }
]

export default ProductData