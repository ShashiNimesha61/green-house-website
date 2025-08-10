import logo from './logo.png';
import NavLogoOne from './NavLogoOne.png';
import SearchIcon from './search_icon.png';
import NavCartIcon from './nav_cart_icon.png';
import MenuIcon from './menu_icon.png';
import profile_icon from './profile_icon.png';
import main_banner_bg  from './main_banner_bg.jpg';
import main_banner_bg_sm  from './main_banner_bg_sm.jpg';
import white_arrow_icon from './white_arrow_icon.png';
import black_arrow_icon from './black_arrow_icon.png';
import OrganicVegies from './Organic_Vegitables_image.jpg';
import FreshFruits from './Fresh_Fruit.jpg';
import Flowers_image from './Flowers_image.jpg';
import Herbs from './Herbs_image.jpg';
import Seeds from './Seeds.jpg';
import Fertilizers from './Fertilizers.jpg';
import Starter_Planters from './Starter_Planters.jpg';
import pesticides from './pesticides.jpg';
import Garden_Tools from './Garden_Tools.jpg';
import Cucumber from './Cucumber.png';
import star_dull_icon from './star_dull_icon.png';
import star_icon from './star_icon.png';
import cart_icon from './cart_icon.png';
import Bell_Paper from './BellPaper.png';
import Tomato from './Tomato.png';
import CherryTomato from './CherryTomato.png';
import Capsicum from './Capsium.png';
import bottom_Banner_Image from './bottom_banner_image.jpeg';
import bottom_Banner_Image_sm from './bottom_Banner_Image_sm.jpg';
import delivery_truck_icon from './delivery_truck_icon.jpeg';
import fresh_Icon from './Fresh_Icon.jpg';
import guarantee_icon from './guaranted_Icon.png';
import sustainable_Icon from './sustainable_Icon.png';
import add_address_image from './add_address_image.png'
import arrow_right_icon_colored from './arrow_right_icon_colored.png';
import remove_icon from './removeIcon.png';
import add_Icon from './add_icon.png';
import order_icon from './order_icon.png';
import productList_Icon from './productList_icon.png';
import upload_area from './upload_area.png';
import box_icon from './box_icon.png';






// Exporting assets for use in the application

export const assets = {
    logo,
    NavLogoOne,
    SearchIcon,
    NavCartIcon,
    MenuIcon,
    profile_icon,
    main_banner_bg,
    main_banner_bg_sm,
    white_arrow_icon,
    black_arrow_icon,
    OrganicVegies,
    FreshFruits,
    Flowers_image,
    Herbs,
    Seeds,
    Fertilizers,
    Starter_Planters,
    pesticides,
    Garden_Tools,
    Cucumber,
    star_dull_icon,
    star_icon,
    cart_icon,
    Bell_Paper,
    Tomato,
    CherryTomato,
    Capsicum,
    bottom_Banner_Image,
    bottom_Banner_Image_sm,
    delivery_truck_icon,
    fresh_Icon,
    guarantee_icon,
    sustainable_Icon,
    remove_icon,
    arrow_right_icon_colored,
    add_address_image,
    add_Icon,
    order_icon,
    productList_Icon,
    upload_area,
    box_icon,
    

}




export const categories = [
{
    text: "Organic veggies",
    path : "vegetables",
    image : OrganicVegies,
    bgColor : "#FEF6DA",
},
{
    text: "Fresh Fruits",
    path : "Fruits",
    image :FreshFruits ,
    bgColor : "#FEE0E0",
},
{
    text: "Flowers",
    path : "Flowers",
    image : Flowers_image,
    bgColor : "#FEF6DA",
},

{
    text: "Herbs",
    path : "Herbs",
    image : Herbs,
    bgColor : "#FEE0E0",
    
},
{
    text: "Seeds",
    path : "Seeds",
    image: Seeds,
    bgColor : "#FEF6DA",
},
{
    text: "Starter Plants",
    path : "StarterPlants",
    image: Starter_Planters ,
    
    bgColor : "#FEE0E0",
},
{
    text: "Fertilizers",
    path : "Fertilizers",
    image: Fertilizers,
    bgColor : "#FEF6DA",

},
{
    text: "Pesticides",
    path : "Pesticides",
    image:pesticides ,
    bgColor : "#FEE0E0",
},
{
    text: "Gardening Tools",
    path : "GardeningTools",
    image: Garden_Tools,
    bgColor : "#FEF6DA",
},

]

export const features = [
{
    icon: delivery_truck_icon,
    title: "Free Delivery",
    description: "Get free delivery on orders ",

},
{
    icon: fresh_Icon,
    title: "Fresh Products",
    description: " fresh  products",
},
{
    icon: guarantee_icon ,
    title: "Pesticide-Free Guarantee",
    description: "We guarantee that all our products ",
},
{
    icon: sustainable_Icon,
    title: "Sustainable & Eco-Friendly",
    description: "We are committed to sustainable and eco-friendly practices",
}

]


export const footerLinks = [
{
    title: "Quick Links",
    links: [
        {text: "Home", url: "#" },
        {text: "Best Sellers", url: "#" },
        {text: "Offers & Deals", url: "#" },
        {text: "Contact Us", url: "#" },
        {text: "FAQs", url: "#" },

    ],
},

{
    title: "Need Help?",
    links: [
        {text: "Delivery Information", url: "#" },
        {text: "Return & Refund Policy", url: "#" },
        {text: "Payment Methods", url: "#" },
        {text: "Track your Order", url: "#" },
        {text: "Contact Us", url: "#" },

    ],
},

{
    title: "Follow Us",
    links: [
        {text: "Instagram", url: "#" },
        {text: "Twitter", url: "#" },
        {text: "Facebook", url: "#" },
        {text: "YouTube", url: "#" },

    ],
}

]

export const dummyProducts = [

    //Vegetables
    {
        _id: "01",
        name: "Cucumber",
        category: "Vegetables",
        price : 250,
        offerPrice: 220,
        image: [
            Cucumber,
        ],
        description:[
            "Cucumbers are a refreshing and hydrating vegetable",
            "They are low in calories and high in water content",
            "Cucumbers are often used in salads, sandwiches, and as a snack", 
        ],
        inStock: true,

    },
     //Vegetables
    {
        _id: "02",
        name: "Bell Pepper",
        category: "Vegetables",
        price : 1200,
        offerPrice: 1100,
        image: [
            Bell_Paper,
        ],
        description:[
            "Cucumbers are a refreshing and hydrating vegetable",
            "They are low in calories and high in water content",
            "Cucumbers are often used in salads, sandwiches, and as a snack", 
        ],
        inStock: true,

    },
    {
        _id: "03",
        name: "Tomato",
        category: "Vegetables",
        price : 700,
        offerPrice: 650,
        image: [
            Tomato,
        ],
        description:[
            "Cucumbers are a refreshing and hydrating vegetable",
            "They are low in calories and high in water content",
            "Cucumbers are often used in salads, sandwiches, and as a snack", 
        ],
        inStock: true,

    },
    {
        _id: "04",
        name: "Cherry Tomato",
        category: "Vegetables",
        price : 600,
        offerPrice: 500,
        image: [
            CherryTomato,
        ],
        description:[
            "Cucumbers are a refreshing and hydrating vegetable",
            "They are low in calories and high in water content",
            "Cucumbers are often used in salads, sandwiches, and as a snack", 
        ],
        inStock: true,

    },
    {
        _id: "05",
        name: "Capsium",
        category: "Vegetables",
        price : 500,
        offerPrice: 450,
        image: [
            Capsicum,
        ],
        description:[
            "Cucumbers are a refreshing and hydrating vegetable",
            "They are low in calories and high in water content",
            "Cucumbers are often used in salads, sandwiches, and as a snack", 
        ],
        inStock: true,

    }

    ]

    // filepath: c:\Cmpus\HNDIT FOLDER\Assignment\IndividualProject\Final_Project_New\Client\src\assets\assets.js
export const dummyAddress = [
    {
    street: "123 Main St",
    city: "Colombo",
    state: "Western",
    country: "Sri Lanka"
    }
];

export const dummyOrders = [{
    _id: "Ord001",
    userId: "U01",
    items:[
        {
            product: dummyProducts[3],
            quanntity: 2,
            _id: "0001",
        },
    ],
    amount: 89,
    address: dummyAddress[0],
    status:"Order Placed",
    paymentType: "Online",
    isPaid:true,
    createdAt: "2025-06-04",
    updatedAt: "2025-06-05",
},
{
    _id: "Ord002",
    userId: "U02",
    items:[
        {
            product: dummyProducts[0],
            quanntity: 2,
            _id: "0002",
        },
        {
            product: dummyProducts[2],
            quanntity: 2,
            _id: "0002",
        },

    ],
    amount: 89,
    address: dummyAddress[0],
    status:"Order Placed",
    paymentType: "Online",
    isPaid:true,
    createdAt: "2025-06-01",
    updatedAt: "2025-06-05",
},



]








