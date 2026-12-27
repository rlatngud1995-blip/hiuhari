import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import AreaArticle from "../../../components/AreaArticle";
import { articleMeta } from "../../../../lib/area-meta";
import { REGIONS } from "../../../../lib/area-regions";
import { TOPICS } from "../../../../lib/area-topics";
import { SERVICE_INFO, type ServiceSlug } from "../../../../lib/site";

type Props = { params: Promise<{ region: string; service: string }> };

export function generateStaticParams() {
  return Object.entries(TOPICS).flatMap(([region, topics]) =>
    Object.keys(topics).map((service) => ({ region, service }))
  );
}

const find = (region: string, service: string) =>
  Object.hasOwn(TOPICS, region) && Object.hasOwn(TOPICS[region], service) ? TOPICS[region][service] : null;

const photo = (service: string) => {
  const s = SERVICE_INFO[service as ServiceSlug];
  return { src: s.img, alt: s.alt };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region, service } = await params;
  const a = find(region, service);
  return a ? articleMeta(a, `/area/${region}/${service}`, photo(service)) : {};
}

export default async function AreaServicePage({ params }: Props) {
  const { region, service } = await params;
  /* 예전 붙임머리 주소 */
  if (service === "extensions" && Object.hasOwn(TOPICS, region)) {
    permanentRedirect(`/area/${region}/wedding-color`);
  }
  const a = find(region, service);
  if (!a) notFound();

  const r = REGIONS[region];
  const info = SERVICE_INFO[service as ServiceSlug];
  return (
    <AreaArticle
      article={a}
      path={`/area/${region}/${service}`}
      crumbs={[
        ["지역 안내", "/area"],
        [r.name, `/area/${region}`],
        [info.name, `/area/${region}/${service}`],
      ]}
      image={photo(service)}
      serviceName={info.name}
      place={r.full}
      groups={[
        {
          title: `${info.name} 더 알아보기`,
          links: [
            [`${info.name} 스타일 사진과 상담 과정`, info.hair],
            ...Object.entries(TOPICS)
              .filter(([slug]) => slug !== region)
              .map(([slug, t]): [string, string] => [t[service].h, `/area/${slug}/${service}`]),
          ],
        },
      ]}
    />
  );
}
