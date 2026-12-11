interface FooterNavIconLinkProps {
    linkAddress: string,
    linkIcon: React.ReactNode,
    label: string,
}

const FooterNavIconLink = ({linkAddress, linkIcon, label}: FooterNavIconLinkProps) => {
    const isExternal = linkAddress.startsWith("http");
    return (
        <a
            className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-all"
            href={linkAddress}
            aria-label={label}
            {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {linkIcon}
        </a>
    )
}

export default FooterNavIconLink;