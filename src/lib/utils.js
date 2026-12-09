import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-xl-mobile",
            "display-md",
            "display-md-mobile",
            "headline-lg",
            "headline-lg-mobile",
            "headline-sm",
            "title-md",
            "body-lg",
            "body-md",
            "body-sm",
            "label-md",
            "label-sm",
            "label-xs",
          ],
        },
      ],
      "font-family": [
        { font: ["display", "headline", "title", "body", "label"] },
      ],
    },
  },
});
