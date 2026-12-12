import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, home, person, work } from "@/resources";
import { WorkCatalog } from "@/components/work/WorkCatalog";

const ogImage = work.image ?? home.image;

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: ogImage,
    path: work.path,
  });
}

export default function Work() {
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={ogImage}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <WorkCatalog />
    </>
  );
}
