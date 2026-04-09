import { MdOutlineSelectAll } from "react-icons/md";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { FaPizzaSlice } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";
import { BiFoodMenu } from "react-icons/bi";
import { GiNoodles } from "react-icons/gi";
const Categories =[
  {
    id:1,
    name:"All",
    image:<MdOutlineSelectAll className="w-15 h-15 text-green-500"/>

  },
    {
    id:2,
    name:"Breakfast",
    image:<MdOutlineFreeBreakfast className="w-15 h-15 text-green-500"/>

  },
    {
    id:3,
    name:"Soups",
    image:<LuSoup className="w-15 h-15 text-green-500"/>

  },
    {
    id:4,
    name:"Pizza",
    image:<FaPizzaSlice className="w-15 h-15 text-green-500"/>

  },
    {
    id:5,
    name:"Burger",
    image:<GiHamburger className="w-15 h-15 text-green-500 text-center" />

  },
    {
    id:6,
    name:"main_course",
    image:<BiFoodMenu className="w-15 h-15 text-green-500"/>

  },
    {
    id:7,
    name:"Pasta",
    image:<GiNoodles className="w-15 h-15 text-green-500"/>

  },
]
export default Categories