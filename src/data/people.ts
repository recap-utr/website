import type { ImageMetadata } from "astro";
import bergmann from "@/assets/avatars/bergmann.jpg";
import bondarenko from "@/assets/avatars/bondarenko.jpg";
import dumani from "@/assets/avatars/dumani.jpg";
import dykes from "@/assets/avatars/dykes.jpg";
import evert from "@/assets/avatars/evert.jpg";
import gurevych from "@/assets/avatars/gurevych.jpg";
import heinrich from "@/assets/avatars/heinrich.jpg";
import humml from "@/assets/avatars/humml.png";
import lenz from "@/assets/avatars/lenz.jpg";
import reed from "@/assets/avatars/reed.jpg";
import rettinger from "@/assets/avatars/rettinger.jpg";
import robinson from "@/assets/avatars/robinson.jpg";
import sahitaj from "@/assets/avatars/sahitaj.jpg";
import schenkel from "@/assets/avatars/schenkel.jpg";
import schroeder from "@/assets/avatars/schroeder.jpg";
import syed from "@/assets/avatars/syed.jpg";
import ulges from "@/assets/avatars/ulges.jpg";
import vogt from "@/assets/avatars/vogt.jpg";

export interface Person {
  name: string;
  avatar: ImageMetadata;
  email?: string;
  affiliation?: string;
}

const trier = "Trier University";
const fau = "Friedrich-Alexander-Universität Erlangen-Nürnberg";

export const people = {
  bergmann: {
    name: "Prof. Dr. Ralph Bergmann",
    email: "bergmann@uni-trier.de",
    affiliation: trier,
    avatar: bergmann,
  },
  schenkel: {
    name: "Prof. Dr. Ralf Schenkel",
    email: "schenkel@uni-trier.de",
    affiliation: trier,
    avatar: schenkel,
  },
  lenz: { name: "Mirko Lenz", email: "info@mirko-lenz.de", affiliation: trier, avatar: lenz },
  dumani: {
    name: "Dr. Lorik Dumani",
    email: "dumani@uni-trier.de",
    affiliation: trier,
    avatar: dumani,
  },
  sahitaj: {
    name: "Premtim Sahitaj",
    email: "sahitaj@uni-trier.de",
    affiliation: trier,
    avatar: sahitaj,
  },
  rettinger: {
    name: "Prof. Dr. Achim Rettinger",
    email: "rettinger@uni-trier.de",
    affiliation: trier,
    avatar: rettinger,
  },
  heinrich: {
    name: "Philipp Heinrich",
    email: "philipp.heinrich@fau.de",
    affiliation: fau,
    avatar: heinrich,
  },
  dykes: { name: "Nathan Dykes", email: "nathan.dykes@fau.de", affiliation: fau, avatar: dykes },
  humml: { name: "Merlin Humml", email: "merlin.humml@fau.de", affiliation: fau, avatar: humml },
  evert: {
    name: "Prof. Dr. Stephanie Evert",
    email: "stephanie.evert@fau.de",
    affiliation: fau,
    avatar: evert,
  },
  schroeder: {
    name: "Prof. Dr. Lutz Schröder",
    email: "lutz.schroeder@fau.de",
    affiliation: fau,
    avatar: schroeder,
  },
  bondarenko: {
    name: "Alexander Bondarenko",
    email: "alexander.bondarenko@informatik.uni-halle.de",
    affiliation: "Martin Luther University Halle-Wittenberg",
    avatar: bondarenko,
  },
  syed: {
    name: "Shahbaz Syed",
    email: "shahbaz.syed@uni-leipzig.de",
    affiliation: "Leipzig University",
    avatar: syed,
  },
  ulges: {
    name: "Prof. Dr. Adrian Ulges",
    email: "adrian.ulges@hs-rm.de",
    affiliation: "RheinMain University of Applied Sciences",
    avatar: ulges,
  },
  vogt: {
    name: "Prof. Dr. Martin Vogt",
    email: "vogt@hochschule-trier.de",
    affiliation: "Trier University of Applied Sciences",
    avatar: vogt,
  },
  robinson: {
    name: "Jordan Robinson",
    email: "J.Robinson9@liverpool.ac.uk",
    affiliation: "University of Liverpool",
    avatar: robinson,
  },
  gurevych: {
    name: "Prof. Dr. Iryna Gurevych",
    affiliation: "Technical University of Darmstadt",
    avatar: gurevych,
  },
  reed: { name: "Prof. Dr. Chris Reed", affiliation: "University of Dundee", avatar: reed },
} satisfies Record<string, Person>;

export type PersonId = keyof typeof people;
