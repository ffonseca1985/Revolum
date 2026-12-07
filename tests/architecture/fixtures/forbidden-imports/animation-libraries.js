// Fixture for forbidden-dependencies.test.ts: every import below must be rejected by dependency-cruiser
// (Revisão 3, §9.1 rule 14). Not part of any package; never imported.
import lottie from "lottie-web";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Rive } from "@rive-app/canvas";
import { Application } from "pixi.js";
import * as THREE from "three";
import Phaser from "phaser";
import { gsap } from "gsap";

export const fixture = [lottie, DotLottie, Rive, Application, THREE, Phaser, gsap];
