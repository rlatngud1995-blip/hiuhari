import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaArticle from "../../components/AreaArticle";
import { articleMeta } from "../../../lib/area-meta";
import { REGIONS } from "../../../lib/area-regions";
import { TOPICS } from "../../../lib/area-topics";
import { SERVICE_INFO, type ServiceSlug } from "../../../lib/site";

type Props = { params: Promise<{ region: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(REGIONS).map((region) => ({ region }));

const PHOTOS = [
  { src: "/IMG_1444.jpeg", alt: "레이어드 빌드펌 스타일 사진" },
  { src: "/IMG_1425.jpeg", alt: "베이지브라운 염색 스타일 사진" },
  { src: "/IMG_1427.jpeg", alt: "하이레이어드컷 C컬 스타일 사진" },
  { src: "/IMG_1423.jpeg", alt: "밀크브라운 물결펌 스타일 사진" },
  { src: "/IMG_1424.jpeg", alt: "매트브라운 빌드펌 스타일 사진" },
];
const photo = (region: string) => PHOTOS[Object.keys(REGIONS).indexOf(region) % PHOTOS.length];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const r = REGIONS[region];
  return r ? articleMeta(r, `/area/${region}`, photo(region)) : {};
}

export default async function RegionPage({ params }: Props) {
  const { region } = await params;
  const r = REGIONS[region];
  if (!r) notFound();

  const topics = TOPICS[region];
  return (
    <AreaArticle
      article={r}
      path={`/area/${region}`}
      crumbs={[["지역 안내", "/area"], [r.name, `/area/${region}`]]}
      image={photo(region)}
      serviceName="여성 헤어 커트·펌·염색"
      place={r.full}
      groups={[
        {
          title: topics ? `${r.name} 시술별 글` : "시술 메뉴",
          links: topics
            ? Object.entries(topics).map(([s, a]): [string, string] => [a.h, `/area/${region}/${s}`])
            : (["layered-cut", "build-perm", "wave-perm", "color", "wedding-color"] as ServiceSlug[]).map(
                (s): [string, string] => [SERVICE_INFO[s].name, SERVICE_INFO[s].hair]
              ),
        },
        { title: "가까운 지역", links: r.near.map((n): [string, string] => [REGIONS[n].h, `/area/${n}`]) },
      ]}
    />
  );
}
