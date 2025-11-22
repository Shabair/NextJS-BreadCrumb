"use client";

import {generateBreadcrumbs} from "@/lib/Breadcrumb";
import {usePathname} from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";


export default function BreadcrumbCOM() {

    const pathname = usePathname();
    const items = generateBreadcrumbs(pathname); // remove "products" root if needed

    // if (!items.length) return null;

    return (
        <>
            <Breadcrumb  items={items}/>
        </>
    );
}
