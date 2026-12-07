import { FaInstagram, FaWhatsapp, FaFacebook, FaTiktok } from 'react-icons/fa';
import { MdOutlineMail } from 'react-icons/md';
import { Button } from './button';

export function SocialMedias() {
    return (<div className="flex flex-wrap items-center justify-center gap-1">
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/"><FaInstagram className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl " /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/"><FaWhatsapp className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/"><FaFacebook className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/"><FaTiktok className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/"><MdOutlineMail className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
    </div>)
}
