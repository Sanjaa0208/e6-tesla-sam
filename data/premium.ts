import { img } from "@/lib/assets";
import type { Product } from "@/lib/types";
import {
  AUTONOMY_LEAD,
  AWD,
  BLIND_SPOT,
  DISCLAIMER,
  FN_FSD,
  FN_PRICE,
  FN_RANGE_15MIN,
  FN_SOLD_SEPARATELY,
  FRONT_CAMERAS,
  MIRRORS,
  POWER_ANYWHERE,
  SAFETY_LEAD_1,
  SAFETY_LEAD_2,
  W4,
  W8,
  fsd,
  powerShare,
} from "./shared";

const SPEC_IMG = { src: img("Model-Y-2-Specs-LR-AWD-Desktop-Imperial.png"), alt: "Model Y-ийн үзүүлэлт" };

export const modelYPremium: Product = {
  slug: "premium",
  name: "Model Y Premium",
  hero: {
    title: "Model Y Premium",
    image: img("Model-Y-Premium-Hero-Desktop-NA.jpg"),
    tone: "dark",
    badge: "Жилийн 2.99% хүү (APR) боломжтой",
  },
  sections: [
    {
      tone: "dark",
      parts: [
        { type: "intro", title: "Model Y Premium-тай танилцаарай" },
        {
          type: "stats",
          items: [
            { value: "327", unit: "миль", label: "Явах зай (EPA тооцоо)" },
            { value: "4.3", unit: "сек", label: "0-ээс 60 mph хүртэл" },
            { value: "169", unit: "миль", label: "15 минутын цэнэглэлтээр нэмэгдэх зай[^2]" },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "intro",
          title: "Нарийн урласан гадна загвар",
          lead: "Гадна төрх бүрийг гоо үзэмж болон агаарын урсгалын эсэргүүцлийг бодолцон нарийн зохиосон.",
        },
        {
          type: "full",
          image: { src: img("Model-Y-Premium-Exterior-Desktop-NA.jpg"), alt: "Model Y Premium-ийн гадна төрх" },
        },
        {
          type: "cols",
          items: [
            {
              image: { src: img("Model-Y-Exterior-Carousel-Slide-1-Desktop.png"), alt: "Урд хэсэг" },
              title: "Цэвэрхэн шугам",
              text: "Урд хэсгийн цэвэрхэн, хурц шугамууд хүчирхэг төрх өгдөг.",
            },
            {
              image: { src: img("Model-Y-Premium-Exterior-Carousel-Slide-2-Desktop.jpg"), alt: "Дугуй" },
              title: "Зөөлөн явалт",
              text: "Явах эд анги, обуд, дугуй хамтдаа зөөлөн явалтыг бүрдүүлдэг. Идэвхтэй болон идэвхгүй дуу намсгах систем салоныг тусгаарлаж, чимээгүй аялал өгнө.",
            },
            {
              image: { src: img("Model-Y-Exterior-Carousel-Slide-3-Desktop.png"), alt: "Хойд гэрэл" },
              title: "Өвөрмөц гэрэлтүүлэг",
              text: "Машиныг хөндлөн дайрсан ганц гэрэл нь биеийн хавтангаас гэрлээ тусгадаг төрлийн анхны хойд гэрэл юм.",
            },
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "intro",
          title: "Premium тав тух",
          lead: "Шилэн тааз бүхий өргөн салон долоон хүн[^3] хүртэл тухтай сууна. Дээд зэргийн материал, дэвшилтэт боломжууд, эргэн тойрны гэрэлтүүлэг нь салоныг сэтгэл татам болгодог.",
        },
        {
          type: "cols",
          items: [
            {
              title: "Аль суудалд ч тохь тухтай",
              text: "Урд болон хойд мэдрэгч дэлгэцээр агааржуулалт, зугаа цэнгэлийн тохиргоог хялбар удирдана. HEPA шүүлтүүр агаарын чанарыг сайжруулна. Эхний хоёр эгнээний суудлыг налуулж, халааж болох ба зөөлөн даавуун материал бүх зорчигчид нэмэлт тав тух өгнө.",
            },
            {
              title: "Дуугаар бүрхэгдсэн орчин",
              text: "Дотогш орж, хаалгаа хаагаад тусгайлан бүтээсэн дуу тусгаарлагч шилний гайхалтай нам гүмийг мэдэрнэ үү. Дуртай дуугаа асаахад салон тань хувийн студи болно.",
            },
            {
              title: "Бүрэн холбогдсон",
              text: "Дуудлага тод, өгөгдөл хурдан татагдана. Таныг ойртоход хаалга, ачааны тасалгаа өөрөө түгжээгээ тайлна. Холболт болон дохионы хүрээ таныг машинтайгаа тасралтгүй холбож өгнө. Bluetooth нь танд болон зорчигчдод зугаа цэнгэл өгнө.",
            },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "intro",
          title: "Өргөн тасалгаа",
          lead: "76 куб футын багтаамжтай тул долоон хүн[^3] болон тэдний хэрэгтэй бүх юмыг багтаана. Таныг ойртоход ачааны тасалгаа гар хөдөлгөөнгүйгээр нээгдэх тул цүнх, хүнс, спортын хэрэгслээ хялбар ачина. Хоёр, гурав дахь эгнээний суудал[^3] хавтгай нугалагдаж, нэмэлт зай гаргана.",
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "split",
          image: { src: img("Model-Y-Premium-Remote-Desktop-NA.jpg"), alt: "Tesla апп-аар алсаас удирдах" },
          title: "Хаанаас ч, хэзээ ч удирдана",
          leads: [
            "Утсаа түлхүүр болгон ашиглахаас гадна Tesla апп-аар машинаа алсаас урьдчилан тохируулах, нээх, хянах боломжтой.",
          ],
          features: {
            layout: "two",
            items: [
              {
                title: "Салоны температурыг тохируулах",
                text: "Суухаасаа өмнө салоноо халаах эсвэл хөргөнө. Pet Mode нь таныг эзгүй үед тэжээвэр амьтныг тухтай байлгаж, Camp Mode нь кемпингийн үеэр салоныг дулаахан байлгана.",
              },
              { title: "Нэг товшилтоор түгжих, тайлах", text: "Та байхгүй үед бусдад нэвтрэх эрх олгоно." },
              {
                title: "Машинаа хянах",
                text: "Sentry Mode-г асааж, хараа хяналтгүй үед машины эргэн тойрныг ажиглана.",
              },
              {
                title: "Цэнэгээ хянах",
                text: "Цэнэглэх хуваарь тохируулах, цэнэглэлтийг эхлүүлэх болон зогсоох, цэнэглэлтийн явцыг харах боломжтой.",
              },
            ],
          },
        },
      ],
    },
    {
      parts: [
        {
          type: "split",
          reverse: true,
          image: { src: img("Model-Y-Premium-Safety-Desktop-NA.jpg"), alt: "Model Y Premium-ийн аюулгүй байдал" },
          title: "Таны аюулгүй байдлын төлөө бүтээсэн",
          leads: [
            SAFETY_LEAD_1,
            SAFETY_LEAD_2,
            "Идэвхгүй болон идэвхтэй аюулгүйн системүүд хамтдаа Tesla машиныг гэмтэх магадлал хамгийн бага, дэлхийн хамгийн аюулгүй машин болгоход чиглэсэн.",
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        { type: "intro", title: "Аяллын ирээдүй бол автомат жолоодлого", lead: AUTONOMY_LEAD },
        {
          type: "full",
          image: {
            src: img("Model-Y-Future-of-Travel-is-Autonomous-V15-Desktop-Poster.jpg"),
            alt: "Автомат аялал",
          },
        },
        {
          type: "cols",
          items: [fsd(4), FRONT_CAMERAS, BLIND_SPOT],
        },
      ],
    },
    {
      parts: [
        {
          type: "cols",
          layout: "two",
          flush: true,
          items: [
            {
              image: { src: img("Model-Y-V2L-Desktop-Poster.jpg"), alt: "Машинаас цахилгаан авах", gap: "lg" },
              ...POWER_ANYWHERE,
            },
            {
              image: { src: img("Model-Y-V2H-Desktop-Poster.jpg"), alt: "Машинаас гэрт цахилгаан өгөх", gap: "lg" },
              ...powerShare(5),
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
          title: "Model Y Premium-ийн үзүүлэлтүүд",
          toggleLabel: "Хөтлөгч",
          variants: [
            {
              key: "premAWD",
              label: "Бүх дугуй хөтлөгч (AWD)",
              image: SPEC_IMG,
              groups: [
                {
                  title: "Хөтлөгч",
                  rows: [
                    ["Явах зай (EPA тооцоо)", "327 миль"],
                    ["Хурдатгал", "4.3 сек (0-60 mph)"],
                    ["Хөтлөгч", AWD],
                  ],
                },
                {
                  title: "Хэмжээ",
                  rows: [
                    ["Жин (хоосон)", "4,473 фунт"],
                    ["Ачааны багтаамж", "76 куб фут"],
                    ["Обуд", '19" эсвэл 20"'],
                    ["Суудал", "7 суудал хүртэл"],
                    ["Дэлгэц", '16" төвийн мэдрэгч дэлгэц\n8" хойд мэдрэгч дэлгэц'],
                    ["Замын зай (клиренс)", '6.6"'],
                    ["Нийт өргөн", MIRRORS],
                    ["Нийт өндөр", '63.9"'],
                    ["Нийт урт", '188.6"'],
                  ],
                },
                {
                  title: "Цэнэглэлт",
                  rows: [
                    ["Supercharging дээд хүч / төлбөрийн төрөл", "250 kW хүртэл; ашигласнаар төлнө"],
                    ["Цэнэглэх хурд", "15 минутад 169 миль хүртэл нэмнэ[^2]"],
                  ],
                },
                {
                  title: "Баталгаа",
                  rows: [
                    ["Машины үндсэн баталгаа", W4],
                    ["Батерей ба хөтлөгч хэсэг", W8],
                  ],
                },
              ],
            },
            {
              key: "premRWD",
              label: "Хойд дугуй хөтлөгч (RWD)",
              image: SPEC_IMG,
              groups: [
                {
                  title: "Хөтлөгч",
                  rows: [
                    ["Явах зай (EPA тооцоо)", "355 миль"],
                    ["Хурдатгал", "5.4 сек (0-60 mph)"],
                    ["Хөтлөгч", "Хойд дугуй хөтлөгч (RWD)"],
                  ],
                },
                {
                  title: "Хэмжээ",
                  rows: [
                    ["Жин (хоосон)", "4,184 фунт"],
                    ["Ачааны багтаамж", "76 куб фут"],
                    ["Обуд", '19" эсвэл 20"'],
                    ["Суудал", "5 суудал"],
                    ["Дэлгэц", '16" төвийн мэдрэгч дэлгэц\n8" хойд мэдрэгч дэлгэц'],
                    ["Замын зай (клиренс)", '6.6"'],
                    ["Нийт өргөн", MIRRORS],
                    ["Нийт өндөр", '63.9"'],
                    ["Нийт урт", '188.6"'],
                  ],
                },
                {
                  title: "Цэнэглэлт",
                  rows: [
                    ["Supercharging дээд хүч / төлбөрийн төрөл", "250 kW хүртэл; ашигласнаар төлнө"],
                    ["Цэнэглэх хурд", "15 минутад 182 миль хүртэл нэмнэ[^2]"],
                  ],
                },
                {
                  title: "Баталгаа",
                  rows: [
                    ["Машины үндсэн баталгаа", W4],
                    ["Батерей ба хөтлөгч хэсэг", W8],
                  ],
                },
              ],
            },
          ],
          footnotes: [
            {
              n: 1,
              text: `${FN_PRICE} Model Y L Premium-ийн эхлэх үнэ хүргэлт, захиалгын хураамжтай (татвар болон бусад хураамжгүй) $65,630 болно.`,
            },
            { n: 2, text: FN_RANGE_15MIN },
            { n: 3, text: "Зөвхөн долоон суудалтай тохиргоотой Model Y Premium All-Wheel Drive-д боломжтой." },
            { n: 4, text: FN_FSD },
            { n: 5, text: FN_SOLD_SEPARATELY },
          ],
          disclaimer: DISCLAIMER,
        },
      ],
    },
  ],
  end: {
    title: "Model Y Premium",
    image: { src: img("Model-Y-Premium-End-Desktop-NA.jpg"), alt: "Model Y Premium" },
    padTop: true, // original: padding-bottom:0 only
  },
};
