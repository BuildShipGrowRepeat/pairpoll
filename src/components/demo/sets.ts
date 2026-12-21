import { messagesFor, type MessageKey } from "../../i18n";
import type { Language } from "../../i18n/language";

// Sample items for the demo. Original placeholder artwork made for Pairpoll (public/demo).
export interface DemoItem {
  id: string;
  name: string;
  src: string;
}

export interface DemoSet {
  question: string;
  ratio: string;
  items: DemoItem[];
}

const art = (id: string, name: MessageKey) => ({ id, name, src: `/demo/${id}.svg` });

export const demoSets = {
  thumbnails: {
    question: "demoQuestionWhichThumbnailWouldYouClick",
    ratio: "16 / 9",
    items: [
      art("sunrise-hike", "demoItemSunriseHike"),
      art("ramen-at-home", "demoItemRamenAtHome"),
      art("rocket-launch", "demoItemRocketLaunch"),
      art("plant-care", "demoItemPlantCare"),
      art("bike-repair", "demoItemBikeRepair"),
      art("city-at-night", "demoItemCityAtNight"),
    ],
  },
  "ad-creatives": {
    question: "demoQuestionWhichAdWouldMakeYouStopScrolling",
    ratio: "1 / 1",
    items: [
      art("ad-can-close-up", "demoItemAdCanCloseUp"),
      art("ad-bold-headline", "demoItemAdBoldHeadline"),
      art("ad-new-badge", "demoItemAdNewBadge"),
      art("ad-on-the-beach", "demoItemAdOnTheBeach"),
    ],
  },
  logos: {
    question: "demoQuestionWhichLogoSuitsAGardenShop",
    ratio: "1 / 1",
    items: [
      art("logo-leaf-mark", "demoItemLogoLeafMark"),
      art("logo-monogram", "demoItemLogoMonogram"),
      art("logo-round-badge", "demoItemLogoRoundBadge"),
      art("logo-wordmark", "demoItemLogoWordmark"),
    ],
  },
  designs: {
    question: "demoQuestionWhichPageWouldYouKeepReading",
    ratio: "4 / 3",
    items: [
      art("design-split-hero", "demoItemDesignSplitHero"),
      art("design-big-photo", "demoItemDesignBigPhoto"),
      art("design-card-grid", "demoItemDesignCardGrid"),
      art("design-centered", "demoItemDesignCentered"),
    ],
  },
  photos: {
    question: "demoQuestionWhichPhotoShouldGoOnTheWall",
    ratio: "3 / 2",
    items: [
      art("photo-wide-lake", "demoItemPhotoWideLake"),
      art("photo-boat-close-up", "demoItemPhotoBoatCloseUp"),
      art("photo-golden-hour", "demoItemPhotoGoldenHour"),
      art("photo-from-the-dock", "demoItemPhotoFromTheDock"),
    ],
  },
  "product-images": {
    question: "demoQuestionWhichPhotoWouldMakeYouOpenTheListing",
    ratio: "1 / 1",
    items: [
      art("product-white-background", "demoItemProductWhiteBackground"),
      art("product-on-a-desk", "demoItemProductOnADesk"),
      art("product-with-coffee", "demoItemProductWithCoffee"),
      art("product-from-above", "demoItemProductFromAbove"),
    ],
  },
  "video-cuts": {
    question: "demoQuestionWhichOpeningMakesYouWantToKeepWatching",
    ratio: "16 / 9",
    items: [
      art("cut-problem-first", "demoItemCutProblemFirst"),
      art("cut-product-first", "demoItemCutProductFirst"),
      art("cut-face-first", "demoItemCutFaceFirst"),
      art("cut-result-first", "demoItemCutResultFirst"),
    ],
  },
  "app-screenshots": {
    question: "demoQuestionWhichFirstScreenshotMakesYouWantTheApp",
    ratio: "9 / 16",
    items: [
      art("app-caption-above", "demoItemAppCaptionAbove"),
      art("app-one-big-feature", "demoItemAppOneBigFeature"),
      art("app-dark-version", "demoItemAppDarkVersion"),
      art("app-plain-screen", "demoItemAppPlainScreen"),
    ],
  },
} satisfies Record<string, { question: MessageKey; ratio: string; items: (DemoItem & { name: MessageKey })[] }>;

export type DemoSetName = keyof typeof demoSets;
export const demoSetNames = Object.keys(demoSets) as [DemoSetName, ...DemoSetName[]];

export function localizedDemo(set: DemoSetName, language: Language): DemoSet {
  const t = messagesFor(language);
  const demo = demoSets[set];
  return { ...demo, question: t(demo.question), items: demo.items.map((item) => ({ ...item, name: t(item.name) })) };
}
