import type { ColItem } from "@/lib/types";

/** Copy that repeats across several product pages. */

export const W4 = "4 жил буюу 50,000 миль, аль нь түрүүлж хүрэх";
export const W8 = "8 жил буюу 120,000 миль, аль нь түрүүлж хүрэх";
export const MIRRORS = 'Толь нугалсан: 78.0"\nТоль дэлгэсэн: 83.8"';
export const MIRRORS_2 = 'Толь нугалсан: 78"\nТоль дэлгэсэн: 83.8"';
export const AWD = "Хос моторт бүх дугуй хөтлөгч (AWD)";

export const AUTONOMY_LEAD =
  "Саад тотгор хэт ойртоход Automatic Emergency Braking, эгнээнээсээ гарахаас сэргийлэх Lane Departure Avoidance зэрэг идэвхтэй аюулгүйн боломжуудтай. Илүү олон боломж нээхийн тулд Full Self-Driving (Supervised)-д шилжиж болно.";

export const fsd = (note: number): ColItem => ({
  title: "Full Self-Driving (Supervised)",
  text: `Таны хяналт дор илүү идэвхтэй удирдамж, жолоодлогын тусламж үзүүлэхэд зориулсан дэвшилтэт жолоочийн туслах боломжуудын иж бүрдэл.[^${note}]`,
});

export const FRONT_CAMERAS: ColItem = {
  title: "Урд камерууд",
  text: "Илүү сайн харагдац нь аюулгүй байдал, хялбар зогсоол болон жолоочийн туслах боломжуудад тусална.",
};

export const BLIND_SPOT: ColItem = {
  title: "Сохор бүсийн хяналт",
  text: "Анхааруулах гэрэл болон дэлгэц дээрх дүрслэл нь эргэн тойрноо аюулгүй шалгахад тусална.",
};

export const POWER_ANYWHERE: ColItem = {
  title: "Хаана ч цахилгаантай",
  text: "Машинаа зөөврийн цахилгаан сан болгоорой. Машины батерей болон Tesla Outlet Adapter ашиглан гэрэл, зөөврийн компьютер, хөргөгч, халаагуур, цахилгаан багаж зэрэг төхөөрөмжийг тэжээнэ.",
};

export const powerShare = (note: number): ColItem => ({
  title: "Бусадтай хуваалцах хүч",
  text: `Машины батерей болон Tesla Outlet Adapter ашиглан өрөөний халаагуур, цахилгаан дугуй, цахилгаан багаж зэрэг бусад төхөөрөмжийг тэжээнэ.[^${note}] Powerwall 3-тай бол машины батерейд хадгалсан энергийг гэрийн нөөц цахилгааны хугацааг уртасгахад ашиглаж болно.`,
});

export const SAFETY_LEAD_1 =
  "Tesla-д аюулгүй байдал хамгийн эн тэргүүнд ордог. Tesla машин бүр цохилт шингээх бүс, зорчигчийн тасалгаа руу нэвтрэлтээс сэргийлэх хатуу бүтэц, олон дэр (airbag)-тэй бөгөөд зорчигчдыг хамгаална.";
export const SAFETY_LEAD_2 =
  "Идэвхтэй аюулгүйн боломжууд цохилтын хүнд байдлыг бууруулах, эсвэл ослоос бүрмөсөн сэргийлэхэд тусална. Forward Collision Warning, Active Emergency Braking, Lane Departure Avoidance нь стандарт тоноглолд орно.";

export const DISCLAIMER = "Машиныг зөвхөн жишээ болгон үзүүлсэн. Бодит загвар өөр байж болно.";
export const FN_PRICE = "Үнэд хүргэлт болон захиалгын хураамж, татвар болон бусад хураамж ороогүй. Өөрчлөгдөж болно.";
export const FN_FSD =
  "Full Self-Driving (Supervised) нь жолоочийг үргэлж анхаарал тавьж байхыг шаарддаг бөгөөд машиныг бүрэн автомат болгодоггүй.";
export const FN_SOLD_SEPARATELY = "Тоног төхөөрөмжийг тусад нь зарна.";
export const FN_RANGE_15MIN = "15 минутад нэмэгдэх зайг тогтмол хурдны өгөгдөл дээр тулгуурлан тооцсон.";
