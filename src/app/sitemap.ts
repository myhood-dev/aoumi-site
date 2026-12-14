import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{return ["","/business","/critical-sprint","/strength","/about","/news","/contact"].map(path=>({url:"https://www.aoumi.art"+path}));}
