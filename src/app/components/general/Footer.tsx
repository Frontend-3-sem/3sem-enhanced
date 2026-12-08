// Utils

// Next
import {
  FaAngleDown,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";
import Image from "next/image";

// Components
import FooterArticle from "./FooterArticle";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="mt-6 footerbg pb-12 pt-16 px-8">
      <div className="grid lg:flex lg:gap-6 lg:justify-between">
        <div className="text-center md:text-left">
          <Logo />
          <div className="mt-16 mb-12">
            <h3 className=" text-accent1">Location</h3>
            <p className="mt-6">Kompagnistræde 278</p>
            <p className="mt-4">1265 København K</p>
          </div>
          <div>
            <h3 className="text-accent1">Opening hours</h3>
            <p className="mt-6">WED - THU: 10:30 PM TO 3:00 AM</p>
            <p className="mt-4">SAT - SUN: 11:00 PM TO 5:00 AM</p>
          </div>
        </div>
        <div className="hidden md:grid lg:grid-cols-2 lg:gap-6">
          <div className="my-8 lg:my-0">
            <h3 className="text-accent1">News</h3>
            <FooterArticle
              icon={
                <Image
                  width={100}
                  height={100}
                  src="/assets/content-img/recent_post1.jpg"
                  alt="Article thumbnail"
                  className="h-full"
                ></Image>
              }
              text="Lorem Ipsum is simply dummy text of the printing and typesetting."
              date="April 17, 2026"
              className="my-12"
            />
            <FooterArticle
              icon={
                <Image
                  width={100}
                  height={100}
                  src="/assets/content-img/recent_post2.jpg"
                  alt="Article thumbnail"
                  className="h-full"
                ></Image>
              }
              text="Lorem Ipsum is simply dummy text of the printing and typesetting."
              date="April 17, 2026"
              className=""
            />
          </div>
          <div>
            <h3 className="text-accent1">Posts</h3>
            <FooterArticle
              icon={<FaXTwitter className="text-accent1" />}
              text="It is a long established fact that a reader will be distracted by the readable... "
              date="5 hours ago"
              className="my-12"
            />
            <FooterArticle
              icon={<FaXTwitter className="text-accent1" />}
              text="It is a long established fact that a reader will be distracted by the readable... "
              date="5 hours ago"
              className=""
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center md:flex-row md:justify-between mt-12 mb-4">
        <div className="hidden md:inline-block">
          <p className="text-subtle">NightClub - All Rights Reserved</p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p>Stay connected with us</p>
          <div className="flex gap-6 justify-center mt-4">
            <FaFacebookF className="hover:text-accent1 hover:border-accent1 hover:cursor-pointer border-solid border-2 border-text size-10 p-2" />
            <FaXTwitter className="hover:text-accent1 hover:border-accent1 hover:cursor-pointer border-solid border-2 border-text size-10 p-2" />
            <FaInstagram className="hover:text-accent1 hover:border-accent1 hover:cursor-pointer border-solid border-2 border-text size-10 p-2" />
          </div>
        </div>
        <div className="md:hidden flex flex-col items-center mt-6 mb-4">
          <p className="text-subtle">NightClub</p>
          <p className="text-subtle">All Rights Reserved</p>
        </div>
        <p className="text-subtle">Copyright © NightClub</p>
      </div>
    </footer>
  );
};

export default Footer;
