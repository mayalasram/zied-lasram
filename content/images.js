/* Image catalogue for the Zied Lasram site.
   Upload each photograph with its own filename. Set `src` to that
   path, exactly as the file is named. Do not rename the photograph.
   required: true  → an empty frame stays visible until the file exists.
   required: false → the frame appears only when the file exists.
   Do not point `src` at an image you do not have permission to use. */
(function (root) {
  root.IMAGE_CATALOG = {
    hero: {
      src: "assets/images/hero/hero.jpg",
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
      src: "assets/images/artworks/plate-01.jpg",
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
      src: "assets/images/artworks/plate-02.jpg",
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
      src: "assets/images/artworks/plate-03.jpg",
      required: true,
      zoom: true,
      alt: {
        fr: "Peinture de Zied Lasram",
        en: "Painting by Zied Lasram"
      },
      caption: { fr: "", en: "" },
      credit: ""
    },
    avatars: {
      src: "assets/images/exhibitions/avatars-2009.jpg",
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
      src: "assets/images/djerbahood/erriadh.jpg",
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
      src: "assets/images/exhibitions/kairos-2016.jpg",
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
      src: "assets/images/exhibitions/bale-2016.jpg",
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
      src: "assets/images/exhibitions/jaou-2018.jpg",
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
      src: "assets/images/exhibitions/calliste-2023.jpg",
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
      src: "assets/images/artworks/compassion.jpg",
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
      src: "assets/images/press/kapitalis-bale-2016.jpg",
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
      src: "assets/images/press/webdo-calliste-2023.jpg",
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
