/* Image catalogue for the Zied Lasram site.
   Upload each photograph with its own filename. Set `src` to that
   path, exactly as the file is named. Do not rename the photograph.
   required: true  → an empty frame stays visible until the file exists.
   required: false → the frame appears only when the file exists.
   Do not point `src` at an image you do not have permission to use. */
(function (root) {
  root.IMAGE_CATALOG = {
    hero: {
      src: "Zied Lasram.png",
      required: true,
      zoom: false,
      alt: {
        fr: "Peinture originale de Zied Lasram",
        en: "Original painting by Zied Lasram"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    plate1: {
      src: "Tableau zied lasram.PNG",
      required: true,
      zoom: true,
      alt: {
        fr: "Peinture de Zied Lasram",
        en: "Painting by Zied Lasram"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    plate2: {
      src: "Azur Zied Lasram.PNG",
      required: true,
      zoom: true,
      alt: {
        fr: "Peinture de Zied Lasram",
        en: "Painting by Zied Lasram"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    plate3: {
      src: "Blue mood Zied Lasram.PNG",
      required: true,
      zoom: true,
      alt: {
        fr: "Peinture de Zied Lasram",
        en: "Painting by Zied Lasram"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    plate4: {
      src: "Berlin.PNG",
      required: true,
      zoom: true,
      alt: { fr: "Berlin, Zied Lasram", en: "Berlin, Zied Lasram" },
      caption: { fr: "Berlin", en: "Berlin" },
      credit: ""
    },
    plate5: {
      src: "octopus mosaic.PNG",
      required: true,
      zoom: true,
      alt: { fr: "Mosaïque au poulpe, Zied Lasram", en: "Octopus mosaic, Zied Lasram" },
      caption: { fr: "Octopus mosaic", en: "Octopus mosaic" },
      credit: ""
    },
    plate6: {
      src: "Griffonnages.png",
      required: true,
      zoom: true,
      alt: { fr: "Griffonnages, Zied Lasram", en: "Griffonnages, Zied Lasram" },
      caption: { fr: "Griffonnages", en: "Griffonnages" },
      credit: ""
    },
    studio1: {
      src: "Zied en action.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Zied Lasram au travail dans l’atelier", en: "Zied Lasram at work in the studio" },
      caption: { fr: "Zied en action", en: "Zied en action" },
      credit: ""
    },
    studio2: {
      src: "Zied Lasram photo.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Zied Lasram dessinant", en: "Zied Lasram drawing" },
      caption: { fr: "Zied Lasram", en: "Zied Lasram" },
      credit: ""
    },
    forging: {
      src: "Zied Forging.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Zied Lasram dans l’atelier", en: "Zied Lasram in the workshop" },
      caption: { fr: "Forging", en: "Forging" },
      credit: ""
    },
    djerba: {
      src: "Zied Lasram Djerba.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Zied Lasram à Djerba", en: "Zied Lasram in Djerba" },
      caption: { fr: "Djerba", en: "Djerba" },
      credit: ""
    },
    basel2: {
      src: "Zied Lasram Basel art 2.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Trois œuvres de Zied Lasram exposées à Bâle", en: "Three works by Zied Lasram shown in Basel" },
      caption: { fr: "Basel", en: "Basel" },
      credit: ""
    },
    article: {
      src: "Zied Lasram Article.PNG",
      required: true,
      zoom: false,
      alt: { fr: "Page imprimée sur Zied Lasram", en: "Printed page about Zied Lasram" },
      caption: { fr: "Article", en: "Article" },
      credit: ""
    },
    avatars: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Exposition Avatars, 2009",
        en: "Avatars exhibition, 2009"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    djerbahood: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Zied Lasram à Erriadh, Djerba, dans le cadre de Djerbahood",
        en: "Zied Lasram in Erriadh, Djerba, in connection with Djerbahood"
      },
      caption: {
        fr: "Erriadh, Djerba",
        en: "Erriadh, Djerba"
      },
      credit: "Galerie Itinerrance / Aline Deschamps"
    },
    kairos: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Exposition Kairos, Galerie Kalysté, 2016",
        en: "Kairos exhibition, Galerie Kalysté, 2016"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    basel: {
      src: "Zied Lasram Art Basel.PNG",
      required: false,
      zoom: false,
      alt: {
        fr: "Exposition à la galerie U90, Bâle, 2016",
        en: "Exhibition at Galerie U90, Basel, 2016"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    jaou: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Exposition à la Galerie Kalysté, 2018",
        en: "Exhibition at Galerie Kalysté, 2018"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    calliste: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Exposition Calliste, Galerie Kalysté, 2023",
        en: "Calliste exhibition, Galerie Kalysté, 2023"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    compassion: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Zied Lasram, Compassion, 2025",
        en: "Zied Lasram, Compassion, 2025"
      },
      caption: {
        fr: "Compassion, 2025",
        en: "Compassion, 2025"
      },
      credit: ""
    },
    kapitalis: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Article de Kapitalis sur l’exposition de Bâle, 2016",
        en: "Kapitalis article on the Basel exhibition, 2016"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    webdo: {
      src: "",
      required: false,
      zoom: false,
      alt: {
        fr: "Article de Webdo sur l’exposition Calliste, 2023",
        en: "Webdo article on the Calliste exhibition, 2023"
      },
      caption: { fr: "", en: "" },
      credit: ""
    }
  };
})(window);
