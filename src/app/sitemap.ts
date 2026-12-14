import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{return ["","/business","/strength","/about","/news","/contact"].map(path=>({url:"https://www.aoumi.art"+path}));}
