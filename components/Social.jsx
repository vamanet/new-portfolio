import Link from "next/link"
import { FaGithub,FaLinkedinIn,FaYoutube,FaTelegram } from "react-icons/fa"

const socials =[
    {icon:<FaGithub/> , path:"https://github.com/vamanet"},
    {icon:<FaLinkedinIn/> , path:"https://www.linkedin.com/in/manet-va-364845347/"},
    {icon:<FaYoutube/> , path:""},
    {icon:<FaTelegram/> ,path:"https://t.me/manetva"},
];

const Social = ({containerStyles, iconStyles}) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link key={index} href={item.path} className={iconStyles}>
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;