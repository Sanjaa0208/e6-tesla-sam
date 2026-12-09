import { img } from "@/lib/assets";
import type { Product } from "@/lib/types";
import {
  AUTONOMY_LEAD,
  BLIND_SPOT,
  DISCLAIMER,
  FN_FSD,
  FN_PRICE,
  FN_RANGE_15MIN,
  FN_SOLD_SEPARATELY,
  MIRRORS_2,
  POWER_ANYWHERE,
  SAFETY_LEAD_1,
  SAFETY_LEAD_2,
  W4,
  fsd,
  powerShare,
} from "./shared";

export const modelY: Product = {
  slug: "model-y",
  name: "Model Y",
  hero: {
    title: "Model Y",
    image: img("Model-Y-Hero-Desktop-US.jpg"),
    tone: "light",
    badge: "Жилийн 2.99% хүү (APR) боломжтой",
  },
  sections: [
    {
      tone: "dark",
      parts: [
        { type: "intro", title: "Model Y-тэй танилцаарай" },
        {
          type: "stats",
          items: [
            { value: "348", unit: "миль", label: "Явах зай (EPA тооцоо)" },
            { value: "5", unit: "одтой", label: "Аюулгүй байдлын үнэлгээ[^2]" },
            { value: "74", unit: "куб фут", label: "Ачааны багтаамж" },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "split",
          image: {
            src: img("Model-Y-Standard-Everything-Desktop-NA-Poster.jpg"),
            alt: "Намрын замаар явж буй Model Y",
          },
          title: "Хүссэн бүхэн тань",
          leads: [
            "Хэн бүхэнд, аялал бүрт. Спорт маягаар тохируулсан гадна төрх нь хурц шугам, нарийн гадаргуу, налуу дээвэр, шинэ аэродинамик хөнгөн цагаан обудтай бөгөөд ер бусын үр ашигтай. Илүү хол, илүү хурдан, бага энергитэй явна.",
          ],
          features: {
            layout: "single",
            items: [
              { title: "Таван хүний суудал", text: "Гэр бүл, найзуудаа авч явна уу — таван хүн хүртэл суудалтай." },
              {
                title: "Ачаагаа ачаарай",
                text: "Бүх хүний ачаа тээшийг 74 куб футын ачааны тасалгаанд багтаана. Хоёр дахь эгнээний суудлыг хавтгай нугалж, дугуй, кемпингийн хэрэгсэл зэргийг хийнэ.",
              },
              {
                title: "Тухлан суугаарай",
                text: "Өргөн салон, халаалттай урд суудал, зөөлөн даавуун материалтай, зөөлөн тухтай явалтыг мэдэрнэ үү.",
              },
            ],
          },
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "split",
          reverse: true,
          image: { src: img("Model-Y-Standard-Efficiency-Desktop.jpg"), alt: "Үр ашиг" },
          title: "Ер бусын үр ашиг",
          leads: [
            "Model Y бол АНУ-д хамгийн үр ашигтай цахилгаан SUV юм.[^3] Үр ашиг өндөр байх тусам цаг хугацаанд цэнэглэлтийн зардал багасна.",
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "split",
          image: { src: img("Model-Y-Standard-More-Desktop-NA-Poster.jpg"), alt: "Зугаа цэнгэл" },
          title: "Машинаас илүү зүйл",
          leads: [
            "Model Y-д зугаа цэнгэл бүгд багтсан. Дуртай газартаа зогсоод, төвийн 16 инчийн дэлгэцээр хөгжим, кино, тоглоом тоглуулаарай.[^4] Camp Mode-г асаавал салон тухтай хэвээр байх тул стрийм үзэх, амрах, эсвэл шөнийг өнгөрөөх боломжтой.",
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "split",
          reverse: true,
          image: { src: img("Model-Y-Standard-Connected-Desktop-NA-Poster.jpg"), alt: "Үргэлж холбоотой" },
          title: "Үргэлж холбоотой",
          leads: ["Tesla апп-аар утаснаасаа машинаа хаанаас ч алсаас хянаж, удирдана."],
        },
        {
          type: "cols",
          layout: "narrow",
          items: [
            {
              title: "Алсын температур тохируулга",
              text: "Явахаасаа өмнө салоны температурыг тохируулж, тухтай орчинд суугаарай.",
            },
            {
              title: "Утсан түлхүүр",
              text: "Түлхүүрээ мартахгүй. Ирэхэд утсан түлхүүрээр тайлж, эсвэл Remote Access-ээр түгжиж, тайлна.",
            },
            {
              title: "Pet Mode",
              text: "Таныг эзгүй үед Pet Mode-г асааж, хамт яваа тэжээвэр амьтнаа аюулгүй, дулаахан байлгана.",
            },
            {
              title: "Sentry Mode",
              text: "Хараа хяналтгүй үед Sentry Mode-г асааж, машины эргэн тойрныг ажиглана.",
            },
          ],
        },
      ],
    },
    {
      parts: [
        { type: "intro", title: "Аяллын ирээдүй бол автомат жолоодлого", lead: AUTONOMY_LEAD },
        {
          type: "cols",
          items: [
            fsd(5),
            {
              title: "Урд камерууд",
              text: "Илүү сайн харагдац нь аюулгүй байдал, хялбар зогсоол болон Actually Smart Summon зэрэг жолоочийн туслах боломжуудад тусална.",
            },
            BLIND_SPOT,
            POWER_ANYWHERE,
            powerShare(6),
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "split",
          image: { src: img("Model-Y-Standard-Safety-Desktop-NA.jpg"), alt: "Model Y-ийн аюулгүй байдал" },
          title: "Таны аюулгүй байдлын төлөө бүтээсэн",
          leads: [
            SAFETY_LEAD_1,
            SAFETY_LEAD_2,
            "Идэвхгүй болон идэвхтэй аюулгүйн системүүд хамтдаа Tesla машиныг гэмтэх магадлал маш бага, дэлхийн хамгийн аюулгүй машин болгоход чиглэсэн.",
          ],
        },
      ],
    },
    {
      tone: "dark",
      parts: [
        {
          type: "split",
          reverse: true,
          image: { src: img("Model-Y-Standard-Range-Desktop.jpg"), alt: "Явах зай" },
          title: "Танд хэрэгтэй бүх явах зай",
          leads: [
            "Нэг цэнэглэлтээр EPA тооцоогоор 348 миль хүртэл явна. Урт аялалд Trip Planner ашиглавал таны Tesla замд Supercharging зогсоол нэмж өгнө.",
          ],
        },
        {
          type: "stats",
          items: [
            { value: "15", unit: "мин", label: "166 миль хүртэл нэмж цэнэглэнэ[^7]" },
            { value: "80,000", unit: "+", label: "Дэлхийн Supercharger" },
            { value: "99", unit: "%", label: "Supercharger-ийн ажиллагаа" },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "split",
          image: { src: img("Model-Y-Standard-Affordable-Desktop-NA.jpg"), alt: "Боломжийн үнэтэй" },
          title: "Бензин машинаас илүү хэмнэлттэй",
          leads: [
            "Хаана ч хялбар, хямд цэнэглэхээс эхлээд маш бага засвар үйлчилгээ хүртэл — Model Y-ийг эзэмших зардал ихэвчлэн ижил төрлийн бензин машинаас бага байдаг.",
          ],
        },
        {
          type: "cols",
          items: [
            {
              title: "Цэнэглэх зардал бага",
              text: "Цахилгаан нь ихэвчлэн бензинээс хямд. Шөнөжин гэртээ цэнэглэвэл хямд тарифаар цэнэглээд, өглөө нь хангалттай явах зайтай гарна.",
            },
            {
              title: "Засвар үйлчилгээ бараг шаардахгүй",
              text: "Тос солих, тохируулга хийх, утааны шалгалт хийх шаардлагагүй. Зөвхөн угаагч шингэнээ нэмж, дугуйгаа сэлгэхэд л хангалттай.",
            },
            {
              title: "Солих эд анги цөөн",
              text: "Бензин машины хөдөлгүүр 1,000 гаруй хөдлөх эд ангитай бол Tesla-гийн хөтлөгч ойролцоогоор 20-той. Хөдлөх эд анги цөөн байх нь цаг хугацаанд засвар цөөн, найдвартай байхыг илэрхийлнэ.",
            },
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "specs",
          title: "Model Y-ийн үзүүлэлтүүд",
          variants: [
            {
              key: "std",
              image: { src: img("Model-Y-Standard-Specs-Desktop-Imperial.png"), alt: "Model Y-ийн үзүүлэлт" },
              groups: [
                {
                  title: "Хөтлөгч · Хойд дугуй хөтлөгч",
                  rows: [
                    ["Явах зай (EPA тооцоо)", "348 миль"],
                    ["Хурдатгал", "6.8 сек (0-60 mph)"],
                    ["Хөтлөгч", "Хойд дугуй хөтлөгч (RWD)"],
                  ],
                },
                {
                  title: "Хэмжээ",
                  rows: [
                    ["Жин (хоосон)", "4,061 фунт"],
                    ["Ачааны багтаамж", "74 куб фут"],
                    ["Обуд", '18" эсвэл 19"'],
                    ["Суудал", "5 суудал"],
                    ["Дэлгэц", '16" төвийн мэдрэгч дэлгэц'],
                    ["Замын зай (клиренс)", '6.4"'],
                    ["Нийт өргөн", MIRRORS_2],
                    ["Нийт өндөр", '63.8"'],
                    ["Нийт урт", '188.7"'],
                  ],
                },
                {
                  title: "Цэнэглэлт",
                  rows: [
                    ["Supercharging дээд хүч / төлбөрийн төрөл", "225 kW хүртэл; ашигласнаар төлнө"],
                    ["Цэнэглэх хурд[^7]", "15 минутад 166 миль хүртэл нэмнэ"],
                  ],
                },
                {
                  title: "Баталгаа",
                  rows: [
                    ["Машины үндсэн баталгаа", W4],
                    ["Батерей ба хөтлөгч хэсэг", "8 жил буюу 100,000 миль, аль нь түрүүлж хүрэх"],
                  ],
                },
              ],
            },
          ],
          footnotes: [
            { n: 1, text: FN_PRICE },
            {
              n: 2,
              text: "Засгийн газрын 5 одтой аюулгүй байдлын үнэлгээ нь АНУ-ын Хурдны замын хөдөлгөөний аюулгүй байдлын захиргааны (NHTSA) New Car Assessment Program-ын нэг хэсэг юм.",
            },
            {
              n: 3,
              text: "2026 оны 3-р сарын 25-ны байдлаарх 2026 оны Model Y RWD (18 инчийн обудтай)-ийн EPA MPGe мэдээлэлд үндэслэсэн.",
            },
            { n: 4, text: "Гуравдагч талын захиалга шаардлагатай байж болно." },
            { n: 5, text: FN_FSD },
            { n: 6, text: FN_SOLD_SEPARATELY },
            { n: 7, text: FN_RANGE_15MIN },
          ],
          disclaimer: DISCLAIMER,
        },
      ],
    },
  ],
  end: {
    title: "Model Y",
    image: { src: img("Model-Y-Standard-End-Desktop-NA.jpg"), alt: "Model Y" },
  },
};
