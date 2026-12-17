export const navItems = [
    {
        id:1,
        name:"Home",
        link:'/'
    },
    {
        id:2,
        name:"About Us",
        link:'/aboutus',
    },
    {
        id:3,
        name:"Services",
        dropdown:[
            {id:1, name: "Web Development", link:"/"},
            {id:2, name: "Web Development", link:"/"},
            {id:3, name: "Web Development", link:"/"},
        ],
    },
    {
        id:4,
        name:"Products",
        dropdown:[
            {id:1, name:"Men", link:"/"},
            {id:2, name:"Men", link:"/"},
            {id:3, name:"Men", link:"/"},
        ],
    },
    {
        id:5,
        name:'Contact Us',
        link:'/contact'
    },
]