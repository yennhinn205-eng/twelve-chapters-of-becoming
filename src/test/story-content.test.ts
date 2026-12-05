import { describe, expect, it } from "vitest";
import { storyBlockText, storyChapters, storyIntroduction } from "@/lib/story-content";

describe("Founder story source content", () => {
  it("keeps the supplied introduction through the autonomous-life sentence", () => {
    expect(storyIntroduction.title.vi).toBe("Từ trăn trở tuổi thơ đến một kiến trúc giáo dục toàn diện");
    expect(storyIntroduction.paragraphs).toHaveLength(3);
    expect(storyIntroduction.paragraphs[2]?.vi).toContain("đủ bản lĩnh để tự chủ định hướng cuộc đời mình.");
  });

  it("contains all twelve chapters in the supplied order", () => {
    expect(storyChapters).toHaveLength(12);
    expect(storyChapters.map((chapter) => chapter.title.slice(0, 2))).toEqual([
      "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12",
    ]);
  });

  it("retains the existing chapter three body missing from the supplied HTML", () => {
    expect(storyChapters[2]?.blocks.length).toBeGreaterThan(1);
    expect(storyBlockText(storyChapters[2]!.blocks[0]!)).toBe("Khi bắt đầu đi làm, cô nhận ra thế giới bên ngoài rộng lớn và nhiều tầng lớp hơn rất nhiều so với những gì mình từng hình dung.");
  });

  it("preserves the seven pillars and three philosophy cards", () => {
    const pillars = storyChapters[9]?.blocks.find((block) => block.type === "pillars");
    const concepts = storyChapters[10]?.blocks.find((block) => block.type === "concepts");
    expect(pillars?.type).toBe("pillars");
    if (pillars?.type === "pillars") expect(pillars.items).toHaveLength(7);
    expect(concepts?.type).toBe("concepts");
    if (concepts?.type === "concepts") expect(concepts.items.map((item) => item.title)).toEqual(["Genius", "Human Development", "Synarchy"]);
  });

  it("keeps the selected photos in chapters one and nine", () => {
    const chapterOnePhoto = storyChapters[0]?.blocks.find((block) => block.type === "paragraph" && block.photo);
    const chapterNinePhoto = storyChapters[8]?.blocks.find((block) => block.type === "paragraph" && block.photo);
    expect(chapterOnePhoto?.type === "paragraph" && chapterOnePhoto.photo).toBe("gathering");
    expect(chapterNinePhoto?.type === "paragraph" && chapterNinePhoto.photo).toBe("smiles");
  });
});
