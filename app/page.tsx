import { Card, CardGrid } from "@/components/Cards";
import { Footnotes } from "@/components/Footnotes";
import { Hero } from "@/components/Hero";
import { Container, H2, Lead, Section } from "@/components/Layout";
import { RichText } from "@/components/RichText";
import { getProduct, lineup, meetCards, products } from "@/data";

export default function HomePage() {
  const featured = getProduct("model-y-l")!;

  return (
    <>
      <Hero hero={featured.hero} />

      <Section tone="soft" center>
        <Container>
          <H2>Model Y</H2>
          <Lead center>Дунд оврын цахилгаан SUV. Дөрвөн сонголт.</Lead>
          <CardGrid>
            {lineup.map((item) => {
              const product = products.find((p) => p.slug === item.slug)!;
              return (
                <Card
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  image={item.image}
                  title={product.name}
                  text={item.text}
                />
              );
            })}
          </CardGrid>
        </Container>
      </Section>

      <Section center>
        <Container>
          <H2>Model Y-тэй танилцаарай</H2>
          <Lead center>
            <RichText text={"Дунд оврын цахилгаан SUV\nModel Y бүрт багтсан боломжуудтай танилцаарай."} />
          </Lead>
          <CardGrid>
            {meetCards.map((c) => (
              <Card key={c.title} image={c.image} title={c.title} ratio="tall" />
            ))}
          </CardGrid>
          {/* The hero price and lineup card point at footnote 1; the product page holds the full set. */}
          <Footnotes
            className="text-left"
            items={[
              {
                n: 1,
                text: "Үнэд хүргэлт болон захиалгын хураамж, татвар болон бусад хураамж ороогүй. Өөрчлөгдөж болно. Model Y L Premium-ийн эхлэх үнэ хүргэлт, захиалгын хураамжтай (татвар болон бусад хураамжгүй) $65,630 болно.",
              },
            ]}
          />
        </Container>
      </Section>
    </>
  );
}
