const NavItem = ({ label }) => {
  return (
    <li className="relative group cursor-pointer">
      <span>{label}</span>
      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
    </li>
  )
}

export default NavItem
