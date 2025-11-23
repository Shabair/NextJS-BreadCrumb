
export interface Crumb {
    label: string;
    href: string;
}

function capitalize(word:string):string {

    if (!word) return "";

    return word.split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  }

const generateBreadcrumbs = (pathname: string): Crumb[] => {

    const segments = pathname.split("/").filter(Boolean);

    const breadcrumbs: Crumb[] = [];

    segments.forEach((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
    
        breadcrumbs.push({
          label: capitalize(decodeURIComponent(segment)),
          href,
        });
    });

    return breadcrumbs;
}

export default generateBreadcrumbs;
