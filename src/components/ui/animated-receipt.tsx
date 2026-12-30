import type { CSSProperties } from 'react'

const delay = (value: string) => ({ '--d': value }) as CSSProperties
const m = (v: string) => ({ '--m': v }) as CSSProperties

export const AnimatedReceipt = () => {
  return (
    <svg aria-hidden="true" className="bYBGtbMR" viewBox="0 0 856 434">
      <defs>
        <filter height="200%" id="bar-shadow-blur" width="200%" x="-50%" y="-50%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paper-light"
          x1="0"
          x2="0"
          y1="0"
          y2="434"
        >
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f1f3" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paper-dark"
          x1="0"
          x2="0"
          y1="0"
          y2="434"
        >
          <stop offset="0" stopColor="#1b1b1e" />
          <stop offset="1" stopColor="#111113" />
        </linearGradient>
        <linearGradient id="curtain-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="1" stopColor="#000" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id="curtain-dark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="bar-shade-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.03" />
          <stop offset="1" stopColor="#000" stopOpacity="0.09" />
        </linearGradient>
        <linearGradient id="bar-shade-dark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient cx="50%" cy="50%" id="sheet-glow" r="50%">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="guide-fade-light" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0a0a0a" stopOpacity="0" />
          <stop offset="0.08" stopColor="#0a0a0a" stopOpacity="0.22" />
          <stop offset="0.92" stopColor="#0a0a0a" stopOpacity="0.22" />
          <stop offset="1" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="guide-fade-dark" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fafafa" stopOpacity="0" />
          <stop offset="0.08" stopColor="#fafafa" stopOpacity="0.22" />
          <stop offset="0.92" stopColor="#fafafa" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fafafa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="guide-long-light" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0a0a0a" stopOpacity="0" />
          <stop offset="0.08" stopColor="#0a0a0a" stopOpacity="0.5" />
          <stop offset="0.92" stopColor="#0a0a0a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="guide-long-dark" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fafafa" stopOpacity="0" />
          <stop offset="0.08" stopColor="#fafafa" stopOpacity="0.5" />
          <stop offset="0.92" stopColor="#fafafa" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fafafa" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="underside-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e6e6ea" />
          <stop offset="0.5" stopColor="#c4c4cb" />
          <stop offset="1" stopColor="#9a9aa4" />
        </linearGradient>
        <linearGradient id="underside-dark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1c1c21" />
          <stop offset="0.18" stopColor="#0e0e11" />
          <stop offset="0.5" stopColor="#060607" />
          <stop offset="1" stopColor="#020203" />
        </linearGradient>
      </defs>
      <style>{`
  .bYBGtbMR [data-strip], .bYBGtbMR [data-hill] {
    transform-origin: 0 0;
    transition: transform .6s cubic-bezier(.22,1,.36,1), fill .3s, stroke .3s;
  }
  .group:hover [data-strip], .group:hover [data-hill] {
    transform: var(--m, none);
    /* transition-delay: .7s, 0s, 0s; */
  }
  .bYBGtbMR [data-hill] [data-strip] { --m: none; }
`}</style>
      <g
        className="fill-[#F7F7F8] stroke-foreground/45 group-hover:fill-white dark:fill-[#0f0f10] dark:group-hover:fill-[#131314] [&_.lo]:fill-none [&_.lo]:stroke-foreground/15 [&_path]:transition-colors [&_path]:duration-300 [&_path]:[vector-effect:non-scaling-stroke]"
        strokeLinejoin="round"
        strokeWidth="0.9"
      >
        <g>
          <path
            className="fill-none! stroke-[url(#guide-fade-light)]! dark:stroke-[url(#guide-fade-dark)]!"
            d="M95.20 234.20 L358.00 365.60"
            strokeDasharray="0.5 3.5"
            strokeLinecap="round"
            strokeWidth="1.2"
          />

          <path
            className="fill-none! stroke-[url(#guide-fade-light)]! dark:stroke-[url(#guide-fade-dark)]!"
            d="M469.30 47.20 L732.00 178.60"
            strokeDasharray="0.5 3.5"
            strokeLinecap="round"
            strokeWidth="1.2"
          />

          <path
            className="fill-none! stroke-[url(#guide-fade-light)]! dark:stroke-[url(#guide-fade-dark)]!"
            d="M95.20 294.20 L589.30 47.20"
            strokeDasharray="0.5 3.5"
            strokeLinecap="round"
            strokeWidth="1.2"
          />

          <path
            className="fill-none! stroke-[url(#guide-fade-light)]! dark:stroke-[url(#guide-fade-dark)]!"
            d="M238.00 365.60 L732.00 118.60"
            strokeDasharray="0.5 3.5"
            strokeLinecap="round"
            strokeWidth="1.2"
          />

          <path
            className="fill-none! stroke-foreground/35!"
            d="M113.60 260.40L125.60 266.40M125.60 260.40L113.60 266.40M521.60 56.40L533.60 62.40M533.60 56.40L521.60 62.40M701.60 146.40L713.60 152.40M713.60 146.40L701.60 152.40M293.60 350.40L305.60 356.40M305.60 350.40L293.60 356.40"
            data-part="plus"
            strokeLinecap="round"
            strokeWidth="1.0"
          />

          <path
            className="MDgMwa3Q fill-[url(#underside-light)]! stroke-foreground/45! stroke-[0.9px]! [transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:[d:path('M575.95_196.75_L573.88_196.88_L571.81_196.86_L569.75_196.71_L567.68_196.42_L565.61_196.01_L563.53_195.46_L561.47_194.80_L559.40_194.02_L557.33_193.12_L555.26_192.13_L553.20_191.05_L551.13_189.86_L549.06_188.60_L546.99_187.25_L544.93_185.84_L542.86_184.38_L540.79_182.86_L538.72_181.30_L536.65_179.72_L534.59_178.11_L532.52_176.49_L530.45_174.87_L528.39_173.25_L526.32_171.65_L524.25_170.07_L522.18_168.54_L520.12_167.04_L518.05_165.59_L515.98_164.22_L513.90_162.91_L511.84_161.69_L509.77_160.54_L507.70_159.50_L505.63_158.57_L503.57_157.75_L501.50_157.04_L499.43_156.45_L497.36_156.01_L495.30_155.70_L493.23_155.54_L491.16_155.51_L489.09_155.64_L487.03_155.92_L484.96_156.36_L482.89_156.96_L480.82_157.72_L478.76_158.64_L476.69_159.74_L474.62_161.02_L472.55_162.52_L470.49_164.21_L468.42_166.11_L466.35_168.19_L464.27_170.46_L462.21_172.92_L460.14_175.55_L458.07_178.36_L456.00_181.32_L453.94_184.44_L451.87_187.70_L449.80_191.08_L447.73_194.60_L445.67_198.22_L443.60_201.94_L441.53_205.74_L439.46_209.61_L437.39_213.55_L435.33_217.52_L433.26_221.53_L431.19_225.56_L429.13_229.59_L427.06_233.61_L424.99_237.62_L422.92_241.57_L420.86_245.48_L418.79_249.33_L416.72_253.10_L414.64_256.79_L412.58_260.37_L410.51_263.85_L408.44_267.19_L406.37_270.41_L404.31_273.50_L402.24_276.43_L400.17_279.20_L398.10_281.81_L396.04_284.25_L393.97_286.52_L391.90_288.61_L391.90_289.05_L393.97_288.01_L396.04_286.98_L398.10_285.94_L400.17_284.92_L402.24_283.88_L404.31_282.85_L406.37_281.81_L408.44_280.78_L410.51_279.74_L412.58_278.71_L414.64_277.67_L416.72_276.64_L418.79_275.61_L420.86_274.58_L422.92_273.54_L424.99_272.51_L427.06_271.47_L429.13_270.44_L431.19_269.40_L433.26_268.37_L435.33_267.34_L437.39_266.31_L439.46_265.27_L441.53_264.23_L443.60_263.20_L445.67_262.16_L447.73_261.13_L449.80_260.09_L451.87_259.07_L453.94_258.03_L456.00_257.00_L458.07_255.96_L460.14_254.93_L462.21_253.89_L464.27_252.86_L466.35_251.83_L468.42_250.80_L470.49_249.76_L472.55_248.73_L474.62_247.69_L476.69_246.66_L478.76_245.62_L480.82_244.59_L482.89_243.56_L484.96_242.53_L487.03_241.49_L489.09_240.46_L491.16_239.42_L493.23_238.38_L495.30_237.35_L497.36_236.31_L499.43_235.29_L501.50_234.25_L503.57_233.22_L505.63_232.18_L507.70_231.15_L509.77_230.11_L511.84_229.08_L513.90_228.04_L515.98_227.01_L518.05_225.98_L520.12_224.95_L522.18_223.91_L524.25_222.88_L526.32_221.84_L528.39_220.81_L530.45_219.77_L532.52_218.75_L534.59_217.71_L536.65_216.68_L538.72_215.64_L540.79_214.60_L542.86_213.57_L544.93_212.53_L546.99_211.50_L549.06_210.47_L551.13_209.44_L553.20_208.40_L555.26_207.37_L557.33_206.33_L559.40_205.30_L561.47_204.26_L563.53_203.23_L565.61_202.20_L567.68_201.17_L569.75_200.13_L571.81_199.10_L573.88_198.06_L575.95_197.03Z')] dark:fill-[url(#underside-dark)]!"
            d="M599.94 184.77L597.60 185.60L595.26 186.28L592.93 186.82L590.59 187.23L588.25 187.51L585.91 187.65L583.58 187.67L581.24 187.57L578.90 187.35L576.56 187.03L574.23 186.60L571.89 186.07L569.55 185.45L567.21 184.74L564.88 183.96L562.54 183.11L560.20 182.20L557.86 181.24L555.52 180.24L553.19 179.20L550.85 178.14L548.51 177.06L546.18 175.97L543.84 174.89L541.50 173.81L539.16 172.76L536.83 171.73L534.49 170.74L532.15 169.80L529.81 168.91L527.48 168.09L525.14 167.33L522.80 166.66L520.46 166.07L518.13 165.58L515.79 165.18L513.45 164.89L511.11 164.72L508.78 164.66L506.44 164.73L504.10 164.92L501.76 165.24L499.43 165.70L497.09 166.29L494.75 167.03L492.41 167.90L490.08 168.92L487.74 170.09L485.40 171.43L483.06 172.96L480.73 174.67L478.39 176.56L476.05 178.62L473.71 180.85L471.38 183.25L469.04 185.80L466.70 188.51L464.36 191.36L462.03 194.34L459.69 197.45L457.35 200.67L455.01 204.00L452.68 207.42L450.34 210.92L448.00 214.49L445.66 218.12L443.32 221.79L440.99 225.49L438.65 229.21L436.31 232.94L433.98 236.66L431.64 240.35L429.30 244.02L426.96 247.63L424.63 251.18L422.29 254.66L419.95 258.06L417.61 261.36L415.28 264.55L412.94 267.63L410.60 270.57L408.26 273.38L405.93 276.05L403.59 278.56L401.25 280.91L398.91 283.10L396.58 285.11L394.24 286.95L391.90 288.61L391.90 289.05L394.24 287.88L396.58 286.71L398.91 285.54L401.25 284.38L403.59 283.21L405.93 282.04L408.26 280.87L410.60 279.70L412.94 278.53L415.28 277.36L417.61 276.19L419.95 275.02L422.29 273.86L424.63 272.69L426.96 271.52L429.30 270.35L431.64 269.18L433.98 268.01L436.31 266.84L438.65 265.67L440.99 264.51L443.32 263.34L445.66 262.17L448.00 261.00L450.34 259.83L452.68 258.66L455.01 257.49L457.35 256.32L459.69 255.16L462.03 253.99L464.36 252.82L466.70 251.65L469.04 250.48L471.38 249.31L473.71 248.14L476.05 246.98L478.39 245.81L480.73 244.64L483.06 243.47L485.40 242.30L487.74 241.13L490.08 239.96L492.41 238.79L494.75 237.63L497.09 236.46L499.43 235.29L501.76 234.12L504.10 232.95L506.44 231.78L508.78 230.61L511.11 229.44L513.45 228.28L515.79 227.11L518.13 225.94L520.46 224.77L522.80 223.60L525.14 222.43L527.48 221.26L529.81 220.09L532.15 218.92L534.49 217.76L536.83 216.59L539.16 215.42L541.50 214.25L543.84 213.08L546.18 211.91L548.51 210.74L550.85 209.58L553.19 208.41L555.52 207.24L557.86 206.07L560.20 204.90L562.54 203.73L564.88 202.56L567.21 201.39L569.55 200.23L571.89 199.06L574.23 197.89L576.56 196.72L578.90 195.55L581.24 194.38L583.58 193.21L585.91 192.04L588.25 190.88L590.59 189.71L592.93 188.54L595.26 187.37L597.60 186.20L599.94 185.03Z"
            data-part="curtain"
          />

          <g data-hill="" style={m('translate(-24px,12px)')}>
            <g className="*:data-e:fill-none! *:data-e:stroke-[#76767a] *:data-f:fill-[url(#paper-light)]! *:data-f:stroke-none *:data-p:fill-none! *:data-p:stroke-[#a6a6aa] dark:*:data-e:stroke-[#8e8e91] dark:*:data-f:fill-[url(#paper-dark)]! dark:*:data-p:stroke-[#5e5e61]">
              <path
                data-strip=""
                data-f=""
                d="M540.48 82.84L534.65 81.01L665.17 146.28L661.52 143.36Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M540.48 82.84L534.65 81.01M661.52 143.36L665.17 146.28M540.48 82.84L661.52 143.36"
              />
              <path
                data-strip=""
                data-f=""
                d="M534.65 81.01L531.78 80.66L665.87 147.71L665.17 146.28Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M534.65 81.01L531.78 80.66M665.17 146.28L665.87 147.71"
              />
              <path
                data-strip=""
                data-f=""
                d="M531.78 80.66L529.45 80.59L666.03 148.88L665.87 147.71Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M531.78 80.66L529.45 80.59M665.87 147.71L666.03 148.88"
              />
              <path
                data-strip=""
                data-f=""
                d="M529.45 80.59L527.42 80.66L665.87 149.89L666.03 148.88Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M529.45 80.59L527.42 80.66M666.03 148.88L665.87 149.89"
              />
              <path
                data-strip=""
                data-f=""
                d="M527.42 80.66L525.62 80.85L665.50 150.79L665.87 149.89Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M527.42 80.66L525.62 80.85M665.87 149.89L665.50 150.79"
              />
              <path
                data-strip=""
                data-f=""
                d="M525.62 80.85L523.98 81.12L664.96 151.61L665.50 150.79Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M525.62 80.85L523.98 81.12M665.50 150.79L664.96 151.61"
              />
              <path
                data-strip=""
                data-f=""
                d="M523.98 81.12L522.49 81.46L664.28 152.36L664.96 151.61Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M523.98 81.12L522.49 81.46M664.96 151.61L664.28 152.36"
              />
              <path
                data-strip=""
                data-f=""
                d="M522.49 81.46L521.12 81.86L663.48 153.04L664.28 152.36Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M522.49 81.46L521.12 81.86M664.28 152.36L663.48 153.04"
              />
              <path
                data-strip=""
                data-f=""
                d="M521.12 81.86L519.86 82.32L662.55 153.67L663.48 153.04Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M521.12 81.86L519.86 82.32M663.48 153.04L662.55 153.67"
              />
              <path
                data-strip=""
                data-f=""
                d="M519.86 82.32L517.91 83.24L660.71 154.64L662.55 153.67Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M519.86 82.32L517.91 83.24M662.55 153.67L660.71 154.64"
              />
              <path
                data-strip=""
                data-f=""
                d="M517.91 83.24L515.58 84.41L658.38 155.81L660.71 154.64Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M517.91 83.24L515.58 84.41M660.71 154.64L658.38 155.81"
              />
              <path
                data-strip=""
                data-f=""
                d="M515.58 84.41L513.24 85.58L656.04 156.98L658.38 155.81Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M515.58 84.41L513.24 85.58M658.38 155.81L656.04 156.98"
              />
              <path
                data-strip=""
                data-f=""
                d="M513.24 85.58L510.90 86.75L653.70 158.15L656.04 156.98Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M513.24 85.58L510.90 86.75M656.04 156.98L653.70 158.15"
              />
              <path
                data-strip=""
                data-f=""
                d="M510.90 86.75L508.56 87.92L651.36 159.32L653.70 158.15Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M510.90 86.75L508.56 87.92M653.70 158.15L651.36 159.32"
              />
              <path
                data-strip=""
                data-f=""
                d="M508.56 87.92L506.23 89.09L649.03 160.49L651.36 159.32Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M508.56 87.92L506.23 89.09M651.36 159.32L649.03 160.49"
              />
              <path
                data-strip=""
                data-f=""
                d="M506.23 89.09L503.89 90.26L646.69 161.66L649.03 160.49Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M506.23 89.09L503.89 90.26M649.03 160.49L646.69 161.66"
              />
              <path
                data-strip=""
                data-f=""
                d="M503.89 90.26L501.55 91.43L644.35 162.83L646.69 161.66Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M503.89 90.26L501.55 91.43M646.69 161.66L644.35 162.83"
              />
              <path
                data-strip=""
                data-f=""
                d="M501.55 91.43L499.21 92.59L642.01 163.99L644.35 162.83Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M501.55 91.43L499.21 92.59M644.35 162.83L642.01 163.99"
              />
              <path
                data-strip=""
                data-f=""
                d="M499.21 92.59L496.88 93.76L639.68 165.16L642.01 163.99Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M499.21 92.59L496.88 93.76M642.01 163.99L639.68 165.16"
              />
              <path
                data-strip=""
                data-f=""
                d="M496.88 93.76L494.54 94.93L637.34 166.33L639.68 165.16Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M496.88 93.76L494.54 94.93M639.68 165.16L637.34 166.33"
              />
              <path
                data-strip=""
                data-f=""
                d="M494.54 94.93L492.20 96.10L635.00 167.50L637.34 166.33Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M494.54 94.93L492.20 96.10M637.34 166.33L635.00 167.50"
              />
              <path
                data-strip=""
                data-f=""
                d="M492.20 96.10L489.86 97.27L632.66 168.67L635.00 167.50Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M492.20 96.10L489.86 97.27M635.00 167.50L632.66 168.67"
              />
              <path
                data-strip=""
                data-f=""
                d="M489.86 97.27L487.53 98.44L630.33 169.84L632.66 168.67Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M489.86 97.27L487.53 98.44M632.66 168.67L630.33 169.84"
              />
              <path
                data-strip=""
                data-f=""
                d="M487.53 98.44L485.19 99.61L627.99 171.01L630.33 169.84Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M487.53 98.44L485.19 99.61M630.33 169.84L627.99 171.01"
              />
              <path
                data-strip=""
                data-f=""
                d="M485.19 99.61L482.85 100.78L625.65 172.18L627.99 171.01Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M485.19 99.61L482.85 100.78M627.99 171.01L625.65 172.18"
              />
              <path
                data-strip=""
                data-f=""
                d="M482.85 100.78L480.51 101.94L623.31 173.34L625.65 172.18Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M482.85 100.78L480.51 101.94M625.65 172.18L623.31 173.34"
              />
              <path
                data-strip=""
                data-f=""
                d="M480.51 101.94L478.18 103.11L620.98 174.51L623.31 173.34Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M480.51 101.94L478.18 103.11M623.31 173.34L620.98 174.51"
              />
              <path
                data-strip=""
                data-f=""
                d="M478.18 103.11L475.84 104.28L618.64 175.68L620.98 174.51Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M478.18 103.11L475.84 104.28M620.98 174.51L618.64 175.68"
              />
              <path
                data-strip=""
                data-f=""
                d="M475.84 104.28L473.50 105.45L616.30 176.85L618.64 175.68Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M475.84 104.28L473.50 105.45M618.64 175.68L616.30 176.85"
              />
              <path
                data-strip=""
                data-f=""
                d="M473.50 105.45L471.16 106.62L613.96 178.02L616.30 176.85Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M473.50 105.45L471.16 106.62M616.30 176.85L613.96 178.02"
              />
              <path
                data-strip=""
                data-f=""
                d="M471.16 106.62L468.83 107.79L611.63 179.19L613.96 178.02Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M471.16 106.62L468.83 107.79M613.96 178.02L611.63 179.19"
              />
              <path
                data-strip=""
                data-f=""
                d="M468.83 107.79L466.49 108.96L609.29 180.36L611.63 179.19Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M468.83 107.79L466.49 108.96M611.63 179.19L609.29 180.36"
              />
              <path
                data-strip=""
                data-f=""
                d="M466.49 108.96L464.15 110.13L606.95 181.53L609.29 180.36Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M466.49 108.96L464.15 110.13M609.29 180.36L606.95 181.53"
              />
              <path
                data-strip=""
                data-f=""
                d="M464.15 110.13L461.81 111.29L604.61 182.69L606.95 181.53Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M464.15 110.13L461.81 111.29M606.95 181.53L604.61 182.69"
              />
              <path
                data-strip=""
                data-f=""
                d="M461.81 111.29L459.48 112.40L602.28 183.80L604.61 182.69Z"
              />
              <path
                data-strip=""
                data-e=""
                d="M461.81 111.29L459.48 112.40M604.61 182.69L602.28 183.80"
              />
            </g>

            <path
              className="muAWvFeV fill-foreground/45! stroke-none"
              d="M533.00 89.30L597.60 121.60L589.10 125.85L524.50 93.55Z"
            />
            <path
              className="h6rlFwOt"
              d="M507.50 102.05L589.10 142.85M502.40 104.60L573.80 140.30M497.30 107.15L575.50 146.25M492.20 109.70L546.60 136.90M483.70 113.95L558.50 151.35M478.60 116.50L519.40 136.90"
            />
            <text
              className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
              fontSize="1"
              letterSpacing="0.12"
              style={delay('0.1s')}
              transform="matrix(8.160 4.080 -8.160 4.080 597.600 130.100)"
            >
              SPEC
            </text>
          </g>

          <g className="*:data-e:fill-none! *:data-e:stroke-[#76767a] *:data-f:fill-[url(#paper-light)]! *:data-f:stroke-none *:data-p:fill-none! *:data-p:stroke-[#a6a6aa] dark:*:data-e:stroke-[#8e8e91] dark:*:data-f:fill-[url(#paper-dark)]! dark:*:data-p:stroke-[#5e5e61]">
            <path
              data-strip=""
              data-f=""
              d="M459.48 112.40L457.14 113.37L599.94 184.77L602.28 183.80Z"
              style={m('translate(-24.00px,11.99px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M459.48 112.40L457.14 113.37M602.28 183.80L599.94 184.77"
              style={m('translate(-24.00px,11.99px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M457.14 113.37L454.80 114.20L597.60 185.60L599.94 184.77Z"
              style={m('translate(-23.86px,11.63px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M457.14 113.37L454.80 114.20M599.94 184.77L597.60 185.60"
              style={m('translate(-23.86px,11.63px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M454.80 114.20L452.46 114.88L595.26 186.28L597.60 185.60Z"
              style={m('translate(-23.59px,10.93px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M454.80 114.20L452.46 114.88M597.60 185.60L595.26 186.28"
              style={m('translate(-23.59px,10.93px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M452.46 114.88L450.13 115.42L592.93 186.82L595.26 186.28Z"
              style={m('translate(-23.32px,10.24px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M452.46 114.88L450.13 115.42M595.26 186.28L592.93 186.82"
              style={m('translate(-23.32px,10.24px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M450.13 115.42L447.79 115.83L590.59 187.23L592.93 186.82Z"
              style={m('translate(-23.05px,9.54px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M450.13 115.42L447.79 115.83M592.93 186.82L590.59 187.23"
              style={m('translate(-23.05px,9.54px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M447.79 115.83L445.45 116.11L588.25 187.51L590.59 187.23Z"
              style={m('translate(-22.78px,8.85px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M447.79 115.83L445.45 116.11M590.59 187.23L588.25 187.51"
              style={m('translate(-22.78px,8.85px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M445.45 116.11L443.11 116.25L585.91 187.65L588.25 187.51Z"
              style={m('translate(-22.51px,8.15px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M445.45 116.11L443.11 116.25M588.25 187.51L585.91 187.65"
              style={m('translate(-22.51px,8.15px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M443.11 116.25L440.78 116.27L583.58 187.67L585.91 187.65Z"
              style={m('translate(-22.24px,7.47px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M443.11 116.25L440.78 116.27M585.91 187.65L583.58 187.67"
              style={m('translate(-22.24px,7.47px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M440.78 116.27L438.44 116.17L581.24 187.57L583.58 187.67Z"
              style={m('translate(-21.97px,6.79px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M440.78 116.27L438.44 116.17M583.58 187.67L581.24 187.57"
              style={m('translate(-21.97px,6.79px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M438.44 116.17L436.10 115.95L578.90 187.35L581.24 187.57Z"
              style={m('translate(-21.70px,6.11px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M438.44 116.17L436.10 115.95M581.24 187.57L578.90 187.35"
              style={m('translate(-21.70px,6.11px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M454.80 124.62L453.10 124.45M563.60 179.02L561.90 178.85M454.80 124.62L563.60 179.02"
              style={m('translate(-19.80px,1.54px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M436.10 115.95L433.76 115.63L576.56 187.03L578.90 187.35Z"
              style={m('translate(-21.43px,5.44px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M436.10 115.95L433.76 115.63M578.90 187.35L576.56 187.03"
              style={m('translate(-21.43px,5.44px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M453.10 124.45L450.76 124.13M561.90 178.85L559.56 178.53"
              style={m('translate(-19.61px,1.10px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M433.76 115.63L431.43 115.20L574.23 186.60L576.56 187.03Z"
              style={m('translate(-21.16px,4.77px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M433.76 115.63L431.43 115.20M576.56 187.03L574.23 186.60"
              style={m('translate(-21.16px,4.77px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M450.76 124.13L448.43 123.70M559.56 178.53L557.23 178.10"
              style={m('translate(-19.34px,0.50px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M431.43 115.20L429.09 114.67L571.89 186.07L574.23 186.60Z"
              style={m('translate(-20.89px,4.12px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M431.43 115.20L429.09 114.67M574.23 186.60L571.89 186.07"
              style={m('translate(-20.89px,4.12px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M448.43 123.70L446.09 123.17M557.23 178.10L554.89 177.57"
              style={m('translate(-19.07px,-0.09px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M429.09 114.67L426.75 114.05L569.55 185.45L571.89 186.07Z"
              style={m('translate(-20.62px,3.47px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M429.09 114.67L426.75 114.05M571.89 186.07L569.55 185.45"
              style={m('translate(-20.62px,3.47px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M446.09 123.17L443.75 122.55M554.89 177.57L552.55 176.95"
              style={m('translate(-18.80px,-0.67px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M426.75 114.05L424.41 113.34L567.21 184.74L569.55 185.45Z"
              style={m('translate(-20.35px,2.83px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M426.75 114.05L424.41 113.34M569.55 185.45L567.21 184.74"
              style={m('translate(-20.35px,2.83px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M443.75 122.55L441.41 121.84M552.55 176.95L550.21 176.24"
              style={m('translate(-18.53px,-1.24px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M424.41 113.34L422.08 112.56L564.88 183.96L567.21 184.74Z"
              style={m('translate(-20.08px,2.20px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M424.41 113.34L422.08 112.56M567.21 184.74L564.88 183.96"
              style={m('translate(-20.08px,2.20px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M441.41 121.84L439.08 121.06M550.21 176.24L547.88 175.46"
              style={m('translate(-18.26px,-1.80px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M422.08 112.56L419.74 111.71L562.54 183.11L564.88 183.96Z"
              style={m('translate(-19.81px,1.57px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M422.08 112.56L419.74 111.71M564.88 183.96L562.54 183.11"
              style={m('translate(-19.81px,1.57px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M439.08 121.06L436.74 120.21M547.88 175.46L545.54 174.61"
              style={m('translate(-17.99px,-2.34px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M419.74 111.71L417.40 110.80L560.20 182.20L562.54 183.11Z"
              style={m('translate(-19.54px,0.96px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M419.74 111.71L417.40 110.80M562.54 183.11L560.20 182.20"
              style={m('translate(-19.54px,0.96px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M436.74 120.21L434.40 119.30M545.54 174.61L543.20 173.70"
              style={m('translate(-17.72px,-2.86px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M417.40 110.80L415.06 109.84L557.86 181.24L560.20 182.20Z"
              style={m('translate(-19.27px,0.36px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M417.40 110.80L415.06 109.84M560.20 182.20L557.86 181.24"
              style={m('translate(-19.27px,0.36px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M434.40 119.30L432.06 118.34M543.20 173.70L540.86 172.74"
              style={m('translate(-17.45px,-3.37px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M415.06 109.84L412.73 108.84L555.52 180.24L557.86 181.24Z"
              style={m('translate(-19.01px,-0.23px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M415.06 109.84L412.73 108.84M557.86 181.24L555.52 180.24"
              style={m('translate(-19.01px,-0.23px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M432.06 118.34L429.73 117.34M540.86 172.74L538.52 171.74"
              style={m('translate(-17.18px,-3.87px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M412.73 108.84L410.39 107.80L553.19 179.20L555.52 180.24Z"
              style={m('translate(-18.74px,-0.80px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M412.73 108.84L410.39 107.80M555.52 180.24L553.19 179.20"
              style={m('translate(-18.74px,-0.80px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M429.73 117.34L427.39 116.30M538.52 171.74L536.19 170.70"
              style={m('translate(-16.91px,-4.35px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M410.39 107.80L408.05 106.74L550.85 178.14L553.19 179.20Z"
              style={m('translate(-18.47px,-1.37px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M410.39 107.80L408.05 106.74M553.19 179.20L550.85 178.14"
              style={m('translate(-18.47px,-1.37px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M427.39 116.30L425.05 115.24M536.19 170.70L533.85 169.64"
              style={m('translate(-16.64px,-4.82px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M408.05 106.74L405.71 105.66L548.51 177.06L550.85 178.14Z"
              style={m('translate(-18.20px,-1.92px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M408.05 106.74L405.71 105.66M550.85 178.14L548.51 177.06"
              style={m('translate(-18.20px,-1.92px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M425.05 115.24L422.71 114.16M533.85 169.64L531.51 168.56"
              style={m('translate(-16.37px,-5.27px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M405.71 105.66L403.38 104.57L546.18 175.97L548.51 177.06Z"
              style={m('translate(-17.93px,-2.46px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M405.71 105.66L403.38 104.57M548.51 177.06L546.18 175.97"
              style={m('translate(-17.93px,-2.46px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M422.71 114.16L420.38 113.07M531.51 168.56L529.18 167.47"
              style={m('translate(-16.10px,-5.70px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M403.38 104.57L401.04 103.49L543.84 174.89L546.18 175.97Z"
              style={m('translate(-17.66px,-2.98px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M403.38 104.57L401.04 103.49M546.18 175.97L543.84 174.89"
              style={m('translate(-17.66px,-2.98px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M420.38 113.07L418.04 111.99M529.18 167.47L526.84 166.39"
              style={m('translate(-15.83px,-6.11px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M401.04 103.49L398.70 102.41L541.50 173.81L543.84 174.89Z"
              style={m('translate(-17.39px,-3.49px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M401.04 103.49L398.70 102.41M543.84 174.89L541.50 173.81"
              style={m('translate(-17.39px,-3.49px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M418.04 111.99L415.70 110.91M526.84 166.39L524.50 165.31"
              style={m('translate(-15.56px,-6.51px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M398.70 102.41L396.36 101.36L539.16 172.76L541.50 173.81Z"
              style={m('translate(-17.12px,-3.98px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M398.70 102.41L396.36 101.36M541.50 173.81L539.16 172.76"
              style={m('translate(-17.12px,-3.98px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M415.70 110.91L413.36 109.86M524.50 165.31L522.16 164.26"
              style={m('translate(-15.29px,-6.89px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M396.36 101.36L394.03 100.33L536.83 171.73L539.16 172.76Z"
              style={m('translate(-16.85px,-4.46px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M396.36 101.36L394.03 100.33M539.16 172.76L536.83 171.73"
              style={m('translate(-16.85px,-4.46px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M413.36 109.86L411.03 108.83M522.16 164.26L519.83 163.23"
              style={m('translate(-15.02px,-7.25px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M394.03 100.33L391.69 99.34L534.49 170.74L536.83 171.73Z"
              style={m('translate(-16.58px,-4.92px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M394.03 100.33L391.69 99.34M536.83 171.73L534.49 170.74"
              style={m('translate(-16.58px,-4.92px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M411.03 108.83L408.69 107.84M519.83 163.23L517.49 162.24"
              style={m('translate(-14.75px,-7.59px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M391.69 99.34L389.35 98.40L532.15 169.80L534.49 170.74Z"
              style={m('translate(-16.31px,-5.36px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M391.69 99.34L389.35 98.40M534.49 170.74L532.15 169.80"
              style={m('translate(-16.31px,-5.36px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M408.69 107.84L406.35 106.90M517.49 162.24L515.15 161.30"
              style={m('translate(-14.48px,-7.92px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M389.35 98.40L387.01 97.51L529.81 168.91L532.15 169.80Z"
              style={m('translate(-16.04px,-5.79px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M389.35 98.40L387.01 97.51M532.15 169.80L529.81 168.91"
              style={m('translate(-16.04px,-5.79px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M406.35 106.90L404.01 106.01M515.15 161.30L512.81 160.41"
              style={m('translate(-14.21px,-8.23px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M387.01 97.51L384.68 96.69L527.48 168.09L529.81 168.91Z"
              style={m('translate(-15.77px,-6.20px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M387.01 97.51L384.68 96.69M529.81 168.91L527.48 168.09"
              style={m('translate(-15.77px,-6.20px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M404.01 106.01L401.68 105.19M512.81 160.41L510.48 159.59"
              style={m('translate(-13.94px,-8.51px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M384.68 96.69L382.34 95.93L525.14 167.33L527.48 168.09Z"
              style={m('translate(-15.50px,-6.60px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M384.68 96.69L382.34 95.93M527.48 168.09L525.14 167.33"
              style={m('translate(-15.50px,-6.60px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M401.68 105.19L399.34 104.43M510.48 159.59L508.14 158.83"
              style={m('translate(-13.68px,-8.78px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M382.34 95.93L380.00 95.26L522.80 166.66L525.14 167.33Z"
              style={m('translate(-15.23px,-6.97px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M382.34 95.93L380.00 95.26M525.14 167.33L522.80 166.66"
              style={m('translate(-15.23px,-6.97px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M399.34 104.43L397.00 103.76M508.14 158.83L505.80 158.16"
              style={m('translate(-13.41px,-9.03px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M380.00 95.26L377.66 94.67L520.46 166.07L522.80 166.66Z"
              style={m('translate(-14.96px,-7.33px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M380.00 95.26L377.66 94.67M522.80 166.66L520.46 166.07"
              style={m('translate(-14.96px,-7.33px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M397.00 103.76L394.66 103.17M505.80 158.16L503.46 157.57"
              style={m('translate(-13.14px,-9.26px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M377.66 94.67L375.33 94.18L518.13 165.58L520.46 166.07Z"
              style={m('translate(-14.69px,-7.67px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M377.66 94.67L375.33 94.18M520.46 166.07L518.13 165.58"
              style={m('translate(-14.69px,-7.67px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M394.66 103.17L392.33 102.68M503.46 157.57L501.13 157.08"
              style={m('translate(-12.87px,-9.46px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M375.33 94.18L372.99 93.78L515.79 165.18L518.13 165.58Z"
              style={m('translate(-14.42px,-7.99px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M375.33 94.18L372.99 93.78M518.13 165.58L515.79 165.18"
              style={m('translate(-14.42px,-7.99px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M392.33 102.68L389.99 102.28M501.13 157.08L498.79 156.68"
              style={m('translate(-12.60px,-9.65px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M372.99 93.78L370.65 93.49L513.45 164.89L515.79 165.18Z"
              style={m('translate(-14.15px,-8.29px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M372.99 93.78L370.65 93.49M515.79 165.18L513.45 164.89"
              style={m('translate(-14.15px,-8.29px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M389.99 102.28L387.65 101.99M498.79 156.68L496.45 156.39"
              style={m('translate(-12.33px,-9.82px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M370.65 93.49L368.31 93.32L511.11 164.72L513.45 164.89Z"
              style={m('translate(-13.88px,-8.57px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M370.65 93.49L368.31 93.32M513.45 164.89L511.11 164.72"
              style={m('translate(-13.88px,-8.57px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M387.65 101.99L385.31 101.82M496.45 156.39L494.11 156.22"
              style={m('translate(-12.06px,-9.97px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M368.31 93.32L365.98 93.26L508.78 164.66L511.11 164.72Z"
              style={m('translate(-13.61px,-8.83px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M368.31 93.32L365.98 93.26M511.11 164.72L508.78 164.66"
              style={m('translate(-13.61px,-8.83px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M385.31 101.82L382.98 101.76M494.11 156.22L491.78 156.16"
              style={m('translate(-11.79px,-10.10px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M365.98 93.26L363.64 93.33L506.44 164.73L508.78 164.66Z"
              style={m('translate(-13.34px,-9.08px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M365.98 93.26L363.64 93.33M508.78 164.66L506.44 164.73"
              style={m('translate(-13.34px,-9.08px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M382.98 101.76L380.64 101.83M491.78 156.16L489.44 156.23"
              style={m('translate(-11.52px,-10.21px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M363.64 93.33L361.30 93.52L504.10 164.92L506.44 164.73Z"
              style={m('translate(-13.07px,-9.30px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M363.64 93.33L361.30 93.52M506.44 164.73L504.10 164.92"
              style={m('translate(-13.07px,-9.30px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M380.64 101.83L378.30 102.02M489.44 156.23L487.10 156.42"
              style={m('translate(-11.25px,-10.30px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M361.30 93.52L358.96 93.84L501.76 165.24L504.10 164.92Z"
              style={m('translate(-12.80px,-9.51px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M361.30 93.52L358.96 93.84M504.10 164.92L501.76 165.24"
              style={m('translate(-12.80px,-9.51px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M378.30 102.02L375.96 102.34M487.10 156.42L484.76 156.74"
              style={m('translate(-10.98px,-10.37px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M358.96 93.84L356.63 94.30L499.43 165.70L501.76 165.24Z"
              style={m('translate(-12.54px,-9.69px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M358.96 93.84L356.63 94.30M501.76 165.24L499.43 165.70"
              style={m('translate(-12.54px,-9.69px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M375.96 102.34L373.63 102.80M484.76 156.74L482.43 157.20"
              style={m('translate(-10.71px,-10.42px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M356.63 94.30L354.29 94.89L497.09 166.29L499.43 165.70Z"
              style={m('translate(-12.27px,-9.85px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M356.63 94.30L354.29 94.89M499.43 165.70L497.09 166.29"
              style={m('translate(-12.27px,-9.85px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M373.63 102.80L371.29 103.39M482.43 157.20L480.09 157.79"
              style={m('translate(-10.44px,-10.45px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M354.29 94.89L351.95 95.63L494.75 167.03L497.09 166.29Z"
              style={m('translate(-12.00px,-10.00px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M354.29 94.89L351.95 95.63M497.09 166.29L494.75 167.03"
              style={m('translate(-12.00px,-10.00px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M371.29 103.39L368.95 104.13M480.09 157.79L477.75 158.53"
              style={m('translate(-10.17px,-10.46px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M351.95 95.63L349.61 96.50L492.41 167.90L494.75 167.03Z"
              style={m('translate(-11.73px,-10.12px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M351.95 95.63L349.61 96.50M494.75 167.03L492.41 167.90"
              style={m('translate(-11.73px,-10.12px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M368.95 104.13L366.61 105.00M477.75 158.53L475.41 159.40"
              style={m('translate(-9.90px,-10.45px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M349.61 96.50L347.28 97.52L490.08 168.92L492.41 167.90Z"
              style={m('translate(-11.46px,-10.23px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M349.61 96.50L347.28 97.52M492.41 167.90L490.08 168.92"
              style={m('translate(-11.46px,-10.23px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M366.61 105.00L364.28 106.02M475.41 159.40L473.08 160.42"
              style={m('translate(-9.63px,-10.42px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M347.28 97.52L344.94 98.69L487.74 170.09L490.08 168.92Z"
              style={m('translate(-11.19px,-10.31px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M347.28 97.52L344.94 98.69M490.08 168.92L487.74 170.09"
              style={m('translate(-11.19px,-10.31px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M364.28 106.02L361.94 107.19M473.08 160.42L470.74 161.59"
              style={m('translate(-9.36px,-10.37px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M344.94 98.69L342.60 100.03L485.40 171.43L487.74 170.09Z"
              style={m('translate(-10.92px,-10.38px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M344.94 98.69L342.60 100.03M487.74 170.09L485.40 171.43"
              style={m('translate(-10.92px,-10.38px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M361.94 107.19L359.60 108.53M470.74 161.59L468.40 162.93"
              style={m('translate(-9.09px,-10.31px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M342.60 100.03L340.26 101.56L483.06 172.96L485.40 171.43Z"
              style={m('translate(-10.65px,-10.42px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M342.60 100.03L340.26 101.56M485.40 171.43L483.06 172.96"
              style={m('translate(-10.65px,-10.42px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M359.60 108.53L357.26 110.06M468.40 162.93L466.06 164.46"
              style={m('translate(-8.82px,-10.22px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M340.26 101.56L337.93 103.27L480.73 174.67L483.06 172.96Z"
              style={m('translate(-10.38px,-10.45px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M340.26 101.56L337.93 103.27M483.06 172.96L480.73 174.67"
              style={m('translate(-10.38px,-10.45px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M357.26 110.06L354.93 111.77M466.06 164.46L463.73 166.17"
              style={m('translate(-8.55px,-10.12px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M337.93 103.27L335.59 105.16L478.39 176.56L480.73 174.67Z"
              style={m('translate(-10.11px,-10.46px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M337.93 103.27L335.59 105.16M480.73 174.67L478.39 176.56"
              style={m('translate(-10.11px,-10.46px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M354.93 111.77L352.59 113.66M463.73 166.17L461.39 168.06"
              style={m('translate(-8.28px,-10.00px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M335.59 105.16L333.25 107.22L476.05 178.62L478.39 176.56Z"
              style={m('translate(-9.84px,-10.44px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M335.59 105.16L333.25 107.22M478.39 176.56L476.05 178.62"
              style={m('translate(-9.84px,-10.44px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M352.59 113.66L350.25 115.72M461.39 168.06L459.05 170.12"
              style={m('translate(-8.01px,-9.86px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M333.25 107.22L330.91 109.45L473.71 180.85L476.05 178.62Z"
              style={m('translate(-9.57px,-10.41px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M333.25 107.22L330.91 109.45M476.05 178.62L473.71 180.85"
              style={m('translate(-9.57px,-10.41px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M350.25 115.72L347.91 117.95M459.05 170.12L456.71 172.35"
              style={m('translate(-7.74px,-9.71px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M330.91 109.45L328.58 111.85L471.38 183.25L473.71 180.85Z"
              style={m('translate(-9.30px,-10.36px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M330.91 109.45L328.58 111.85M473.71 180.85L471.38 183.25"
              style={m('translate(-9.30px,-10.36px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M347.91 117.95L345.58 120.35M456.71 172.35L454.38 174.75"
              style={m('translate(-7.47px,-9.54px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M328.58 111.85L326.24 114.40L469.04 185.80L471.38 183.25Z"
              style={m('translate(-9.03px,-10.29px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M328.58 111.85L326.24 114.40M471.38 183.25L469.04 185.80"
              style={m('translate(-9.03px,-10.29px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M345.58 120.35L343.24 122.90M454.38 174.75L452.04 177.30"
              style={m('translate(-7.21px,-9.35px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M326.24 114.40L323.90 117.11L466.70 188.51L469.04 185.80Z"
              style={m('translate(-8.76px,-10.20px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M326.24 114.40L323.90 117.11M469.04 185.80L466.70 188.51"
              style={m('translate(-8.76px,-10.20px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M343.24 122.90L340.90 125.61M452.04 177.30L449.70 180.01"
              style={m('translate(-6.94px,-9.14px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M323.90 117.11L321.56 119.96L464.36 191.36L466.70 188.51Z"
              style={m('translate(-8.49px,-10.09px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M323.90 117.11L321.56 119.96M466.70 188.51L464.36 191.36"
              style={m('translate(-8.49px,-10.09px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M340.90 125.61L338.56 128.46M449.70 180.01L447.36 182.86"
              style={m('translate(-6.67px,-8.92px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M321.56 119.96L319.23 122.94L462.03 194.34L464.36 191.36Z"
              style={m('translate(-8.22px,-9.97px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M321.56 119.96L319.23 122.94M464.36 191.36L462.03 194.34"
              style={m('translate(-8.22px,-9.97px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M338.56 128.46L336.23 131.44M447.36 182.86L445.03 185.84"
              style={m('translate(-6.40px,-8.69px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M319.23 122.94L316.89 126.05L459.69 197.45L462.03 194.34Z"
              style={m('translate(-7.95px,-9.83px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M319.23 122.94L316.89 126.05M462.03 194.34L459.69 197.45"
              style={m('translate(-7.95px,-9.83px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M336.23 131.44L333.89 134.55M445.03 185.84L442.69 188.95"
              style={m('translate(-6.13px,-8.44px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M316.89 126.05L314.55 129.27L457.35 200.67L459.69 197.45Z"
              style={m('translate(-7.68px,-9.67px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M316.89 126.05L314.55 129.27M459.69 197.45L457.35 200.67"
              style={m('translate(-7.68px,-9.67px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M333.89 134.55L331.55 137.77M442.69 188.95L440.35 192.17"
              style={m('translate(-5.86px,-8.17px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M314.55 129.27L312.21 132.60L455.01 204.00L457.35 200.67Z"
              style={m('translate(-7.41px,-9.49px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M314.55 129.27L312.21 132.60M457.35 200.67L455.01 204.00"
              style={m('translate(-7.41px,-9.49px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M331.55 137.77L329.21 141.10M440.35 192.17L438.01 195.50"
              style={m('translate(-5.59px,-7.89px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M312.21 132.60L309.88 136.02L452.68 207.42L455.01 204.00Z"
              style={m('translate(-7.14px,-9.30px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M312.21 132.60L309.88 136.02M455.01 204.00L452.68 207.42"
              style={m('translate(-7.14px,-9.30px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M329.21 141.10L326.88 144.52M438.01 195.50L435.68 198.92"
              style={m('translate(-5.32px,-7.60px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M309.88 136.02L307.54 139.52L450.34 210.92L452.68 207.42Z"
              style={m('translate(-6.87px,-9.09px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M309.88 136.02L307.54 139.52M452.68 207.42L450.34 210.92"
              style={m('translate(-6.87px,-9.09px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M326.88 144.52L324.54 148.02M435.68 198.92L433.34 202.42"
              style={m('translate(-5.05px,-7.30px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M307.54 139.52L305.20 143.09L448.00 214.49L450.34 210.92Z"
              style={m('translate(-6.60px,-8.87px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M307.54 139.52L305.20 143.09M450.34 210.92L448.00 214.49"
              style={m('translate(-6.60px,-8.87px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M324.54 148.02L322.20 151.59M433.34 202.42L431.00 205.99"
              style={m('translate(-4.78px,-6.98px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M305.20 143.09L302.86 146.72L445.66 218.12L448.00 214.49Z"
              style={m('translate(-6.34px,-8.63px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M305.20 143.09L302.86 146.72M448.00 214.49L445.66 218.12"
              style={m('translate(-6.34px,-8.63px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M322.20 151.59L319.86 155.22M431.00 205.99L428.66 209.62"
              style={m('translate(-4.51px,-6.65px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M302.86 146.72L300.52 150.39L443.32 221.79L445.66 218.12Z"
              style={m('translate(-6.07px,-8.38px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M302.86 146.72L300.52 150.39M445.66 218.12L443.32 221.79"
              style={m('translate(-6.07px,-8.38px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M319.86 155.22L317.52 158.89M428.66 209.62L426.32 213.29"
              style={m('translate(-4.24px,-6.31px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M300.52 150.39L298.19 154.09L440.99 225.49L443.32 221.79Z"
              style={m('translate(-5.80px,-8.11px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M300.52 150.39L298.19 154.09M443.32 221.79L440.99 225.49"
              style={m('translate(-5.80px,-8.11px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M317.52 158.89L315.19 162.59M426.32 213.29L423.99 216.99"
              style={m('translate(-3.97px,-5.96px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M298.19 154.09L295.85 157.81L438.65 229.21L440.99 225.49Z"
              style={m('translate(-5.53px,-7.83px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M298.19 154.09L295.85 157.81M440.99 225.49L438.65 229.21"
              style={m('translate(-5.53px,-7.83px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M315.19 162.59L312.85 166.31M423.99 216.99L421.65 220.71"
              style={m('translate(-3.70px,-5.60px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M295.85 157.81L293.51 161.54L436.31 232.94L438.65 229.21Z"
              style={m('translate(-5.26px,-7.53px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M295.85 157.81L293.51 161.54M438.65 229.21L436.31 232.94"
              style={m('translate(-5.26px,-7.53px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M312.85 166.31L310.51 170.04M421.65 220.71L419.31 224.44"
              style={m('translate(-3.43px,-5.23px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M293.51 161.54L291.18 165.26L433.98 236.66L436.31 232.94Z"
              style={m('translate(-4.99px,-7.22px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M293.51 161.54L291.18 165.26M436.31 232.94L433.98 236.66"
              style={m('translate(-4.99px,-7.22px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M310.51 170.04L308.18 173.76M419.31 224.44L416.98 228.16"
              style={m('translate(-3.16px,-4.85px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M291.18 165.26L288.84 168.95L431.64 240.35L433.98 236.66Z"
              style={m('translate(-4.72px,-6.90px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M291.18 165.26L288.84 168.95M433.98 236.66L431.64 240.35"
              style={m('translate(-4.72px,-6.90px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M308.18 173.76L305.84 177.45M416.98 228.16L414.64 231.85"
              style={m('translate(-2.89px,-4.47px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M288.84 168.95L286.50 172.62L429.30 244.02L431.64 240.35Z"
              style={m('translate(-4.45px,-6.57px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M288.84 168.95L286.50 172.62M431.64 240.35L429.30 244.02"
              style={m('translate(-4.45px,-6.57px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M305.84 177.45L303.50 181.12M414.64 231.85L412.30 235.52"
              style={m('translate(-2.62px,-4.07px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M286.50 172.62L284.16 176.23L426.96 247.63L429.30 244.02Z"
              style={m('translate(-4.18px,-6.23px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M286.50 172.62L284.16 176.23M429.30 244.02L426.96 247.63"
              style={m('translate(-4.18px,-6.23px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M303.50 181.12L301.16 184.73M412.30 235.52L409.96 239.13"
              style={m('translate(-2.35px,-3.67px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M284.16 176.23L281.83 179.78L424.63 251.18L426.96 247.63Z"
              style={m('translate(-3.91px,-5.88px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M284.16 176.23L281.83 179.78M426.96 247.63L424.63 251.18"
              style={m('translate(-3.91px,-5.88px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M301.16 184.73L298.83 188.28M409.96 239.13L407.63 242.68"
              style={m('translate(-2.08px,-3.27px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M281.83 179.78L279.49 183.26L422.29 254.66L424.63 251.18Z"
              style={m('translate(-3.64px,-5.52px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M281.83 179.78L279.49 183.26M424.63 251.18L422.29 254.66"
              style={m('translate(-3.64px,-5.52px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M298.83 188.28L296.49 191.76M407.63 242.68L405.29 246.16"
              style={m('translate(-1.81px,-2.86px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M279.49 183.26L277.15 186.66L419.95 258.06L422.29 254.66Z"
              style={m('translate(-3.37px,-5.15px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M279.49 183.26L277.15 186.66M422.29 254.66L419.95 258.06"
              style={m('translate(-3.37px,-5.15px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M296.49 191.76L294.15 195.16M405.29 246.16L402.95 249.56"
              style={m('translate(-1.54px,-2.44px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M277.15 186.66L274.81 189.96L417.61 261.36L419.95 258.06Z"
              style={m('translate(-3.10px,-4.76px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M277.15 186.66L274.81 189.96M419.95 258.06L417.61 261.36"
              style={m('translate(-3.10px,-4.76px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M294.15 195.16L291.81 198.46M402.95 249.56L400.61 252.86"
              style={m('translate(-1.27px,-2.02px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M274.81 189.96L272.48 193.15L415.28 264.55L417.61 261.36Z"
              style={m('translate(-2.83px,-4.38px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M274.81 189.96L272.48 193.15M417.61 261.36L415.28 264.55"
              style={m('translate(-2.83px,-4.38px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M291.81 198.46L289.48 201.65M400.61 252.86L398.28 256.05"
              style={m('translate(-1.00px,-1.60px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M272.48 193.15L270.14 196.23L412.94 267.63L415.28 264.55Z"
              style={m('translate(-2.56px,-3.98px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M272.48 193.15L270.14 196.23M415.28 264.55L412.94 267.63"
              style={m('translate(-2.56px,-3.98px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M289.48 201.65L287.14 204.73M398.28 256.05L395.94 259.13"
              style={m('translate(-0.74px,-1.17px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M270.14 196.23L267.80 199.17L410.60 270.57L412.94 267.63Z"
              style={m('translate(-2.29px,-3.58px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M270.14 196.23L267.80 199.17M412.94 267.63L410.60 270.57"
              style={m('translate(-2.29px,-3.58px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M287.14 204.73L284.80 207.67M395.94 259.13L393.60 262.07"
              style={m('translate(-0.47px,-0.74px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M267.80 199.17L265.46 201.98L408.26 273.38L410.60 270.57Z"
              style={m('translate(-2.02px,-3.17px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M267.80 199.17L265.46 201.98M410.60 270.57L408.26 273.38"
              style={m('translate(-2.02px,-3.17px)')}
            />
            <path
              data-strip=""
              data-p=""
              d="M284.80 207.67L284.80 207.67M393.60 262.07L393.60 262.07M284.80 207.67L393.60 262.07"
              style={m('translate(-0.20px,-0.31px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M265.46 201.98L263.13 204.65L405.93 276.05L408.26 273.38Z"
              style={m('translate(-1.75px,-2.76px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M265.46 201.98L263.13 204.65M408.26 273.38L405.93 276.05"
              style={m('translate(-1.75px,-2.76px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M263.13 204.65L260.79 207.16L403.59 278.56L405.93 276.05Z"
              style={m('translate(-1.48px,-2.34px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M263.13 204.65L260.79 207.16M405.93 276.05L403.59 278.56"
              style={m('translate(-1.48px,-2.34px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M260.79 207.16L258.45 209.51L401.25 280.91L403.59 278.56Z"
              style={m('translate(-1.21px,-1.92px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M260.79 207.16L258.45 209.51M403.59 278.56L401.25 280.91"
              style={m('translate(-1.21px,-1.92px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M258.45 209.51L256.11 211.70L398.91 283.10L401.25 280.91Z"
              style={m('translate(-0.94px,-1.50px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M258.45 209.51L256.11 211.70M401.25 280.91L398.91 283.10"
              style={m('translate(-0.94px,-1.50px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M256.11 211.70L253.77 213.71L396.58 285.11L398.91 283.10Z"
              style={m('translate(-0.67px,-1.07px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M256.11 211.70L253.77 213.71M398.91 283.10L396.58 285.11"
              style={m('translate(-0.67px,-1.07px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M253.77 213.71L251.44 215.55L394.24 286.95L396.58 285.11Z"
              style={m('translate(-0.40px,-0.64px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M253.77 213.71L251.44 215.55M396.58 285.11L394.24 286.95"
              style={m('translate(-0.40px,-0.64px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M251.44 215.55L249.10 217.21L391.90 288.61L394.24 286.95Z"
              style={m('translate(-0.13px,-0.22px)')}
            />
            <path
              data-strip=""
              data-e=""
              d="M251.44 215.55L249.10 217.21M394.24 286.95L391.90 288.61"
              style={m('translate(-0.13px,-0.22px)')}
            />
            <path
              data-strip=""
              data-f=""
              d="M249.10 217.21L246.76 218.69L389.56 290.09L391.90 288.61Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M249.10 217.21L246.76 218.69M391.90 288.61L389.56 290.09"
            />
            <path
              data-strip=""
              data-f=""
              d="M246.76 218.69L244.43 219.98L387.23 291.38L389.56 290.09Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M246.76 218.69L244.43 219.98M389.56 290.09L387.23 291.38"
            />
            <path
              data-strip=""
              data-f=""
              d="M244.43 219.98L242.09 221.16L384.89 292.56L387.23 291.38Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M244.43 219.98L242.09 221.16M387.23 291.38L384.89 292.56"
            />
            <path
              data-strip=""
              data-f=""
              d="M242.09 221.16L239.75 222.33L382.55 293.73L384.89 292.56Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M242.09 221.16L239.75 222.33M384.89 292.56L382.55 293.73"
            />
            <path
              data-strip=""
              data-f=""
              d="M239.75 222.33L237.41 223.49L380.21 294.89L382.55 293.73Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M239.75 222.33L237.41 223.49M382.55 293.73L380.21 294.89"
            />
            <path
              data-strip=""
              data-f=""
              d="M237.41 223.49L235.08 224.66L377.88 296.06L380.21 294.89Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M237.41 223.49L235.08 224.66M380.21 294.89L377.88 296.06"
            />
            <path
              data-strip=""
              data-f=""
              d="M235.08 224.66L232.74 225.83L375.54 297.23L377.88 296.06Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M235.08 224.66L232.74 225.83M377.88 296.06L375.54 297.23"
            />
            <path
              data-strip=""
              data-f=""
              d="M232.74 225.83L230.40 227.00L373.20 298.40L375.54 297.23Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M232.74 225.83L230.40 227.00M375.54 297.23L373.20 298.40"
            />
            <path
              data-strip=""
              data-f=""
              d="M230.40 227.00L228.06 228.17L370.86 299.57L373.20 298.40Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M230.40 227.00L228.06 228.17M373.20 298.40L370.86 299.57"
            />
            <path
              data-strip=""
              data-f=""
              d="M228.06 228.17L225.73 229.34L368.53 300.74L370.86 299.57Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M228.06 228.17L225.73 229.34M370.86 299.57L368.53 300.74"
            />
            <path
              data-strip=""
              data-f=""
              d="M225.73 229.34L223.39 230.51L366.19 301.91L368.53 300.74Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M225.73 229.34L223.39 230.51M368.53 300.74L366.19 301.91"
            />
            <path
              data-strip=""
              data-f=""
              d="M223.39 230.51L221.05 231.67L363.85 303.07L366.19 301.91Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M223.39 230.51L221.05 231.67M366.19 301.91L363.85 303.07"
            />
            <path
              data-strip=""
              data-f=""
              d="M221.05 231.67L218.71 232.84L361.51 304.24L363.85 303.07Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M221.05 231.67L218.71 232.84M363.85 303.07L361.51 304.24"
            />
            <path
              data-strip=""
              data-f=""
              d="M218.71 232.84L216.38 234.01L359.18 305.41L361.51 304.24Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M218.71 232.84L216.38 234.01M361.51 304.24L359.18 305.41"
            />
            <path
              data-strip=""
              data-f=""
              d="M216.38 234.01L214.04 235.18L356.84 306.58L359.18 305.41Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M216.38 234.01L214.04 235.18M359.18 305.41L356.84 306.58"
            />
            <path
              data-strip=""
              data-f=""
              d="M214.04 235.18L211.70 236.35L354.50 307.75L356.84 306.58Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M214.04 235.18L211.70 236.35M356.84 306.58L354.50 307.75"
            />
            <path
              data-strip=""
              data-f=""
              d="M211.70 236.35L209.36 237.52L352.16 308.92L354.50 307.75Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M211.70 236.35L209.36 237.52M354.50 307.75L352.16 308.92"
            />
            <path
              data-strip=""
              data-f=""
              d="M209.36 237.52L207.02 238.69L349.83 310.09L352.16 308.92Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M209.36 237.52L207.02 238.69M352.16 308.92L349.83 310.09"
            />
            <path
              data-strip=""
              data-f=""
              d="M207.02 238.69L204.69 239.86L347.49 311.26L349.83 310.09Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M207.02 238.69L204.69 239.86M349.83 310.09L347.49 311.26"
            />
            <path
              data-strip=""
              data-f=""
              d="M204.69 239.86L202.35 241.03L345.15 312.42L347.49 311.26Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M204.69 239.86L202.35 241.03M347.49 311.26L345.15 312.42"
            />
            <path
              data-strip=""
              data-f=""
              d="M202.35 241.03L200.01 242.19L342.81 313.59L345.15 312.42Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M202.35 241.03L200.01 242.19M345.15 312.42L342.81 313.59"
            />
            <path
              data-strip=""
              data-f=""
              d="M200.01 242.19L197.68 243.36L340.48 314.76L342.81 313.59Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M200.01 242.19L197.68 243.36M342.81 313.59L340.48 314.76"
            />
            <path
              data-strip=""
              data-f=""
              d="M197.68 243.36L195.34 244.53L338.14 315.93L340.48 314.76Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M197.68 243.36L195.34 244.53M340.48 314.76L338.14 315.93"
            />
            <path
              data-strip=""
              data-f=""
              d="M195.34 244.53L193.00 245.70L335.80 317.10L338.14 315.93Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M195.34 244.53L193.00 245.70M338.14 315.93L335.80 317.10"
            />
            <path
              data-strip=""
              data-f=""
              d="M193.00 245.70L190.66 246.87L333.46 318.27L335.80 317.10Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M193.00 245.70L190.66 246.87M335.80 317.10L333.46 318.27"
            />
            <path
              data-strip=""
              data-f=""
              d="M190.66 246.87L188.33 248.04L331.13 319.44L333.46 318.27Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M190.66 246.87L188.33 248.04M333.46 318.27L331.13 319.44"
            />
            <path
              data-strip=""
              data-f=""
              d="M188.33 248.04L185.99 249.21L328.79 320.61L331.13 319.44Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M188.33 248.04L185.99 249.21M331.13 319.44L328.79 320.61"
            />
            <path
              data-strip=""
              data-f=""
              d="M185.99 249.21L183.65 250.38L326.45 321.77L328.79 320.61Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M185.99 249.21L183.65 250.38M328.79 320.61L326.45 321.77"
            />
            <path
              data-strip=""
              data-f=""
              d="M183.65 250.38L181.31 251.54L324.11 322.94L326.45 321.77Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M183.65 250.38L181.31 251.54M326.45 321.77L324.11 322.94"
            />
            <path
              data-strip=""
              data-f=""
              d="M181.31 251.54L178.98 252.71L321.78 324.11L324.11 322.94Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M181.31 251.54L178.98 252.71M324.11 322.94L321.78 324.11"
            />
            <path
              data-strip=""
              data-f=""
              d="M178.98 252.71L176.64 253.88L319.44 325.28L321.78 324.11Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M178.98 252.71L176.64 253.88M321.78 324.11L319.44 325.28"
            />
            <path
              data-strip=""
              data-f=""
              d="M176.64 253.88L174.30 255.05L317.10 326.45L319.44 325.28Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M176.64 253.88L174.30 255.05M319.44 325.28L317.10 326.45"
            />
            <path
              data-strip=""
              data-f=""
              d="M174.30 255.05L171.96 256.22L314.76 327.62L317.10 326.45Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M174.30 255.05L171.96 256.22M317.10 326.45L314.76 327.62"
            />
            <path
              data-strip=""
              data-f=""
              d="M171.96 256.22L169.63 257.39L312.43 328.79L314.76 327.62Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M171.96 256.22L169.63 257.39M314.76 327.62L312.43 328.79"
            />
            <path
              data-strip=""
              data-f=""
              d="M169.63 257.39L167.29 258.56L310.09 329.96L312.43 328.79Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M169.63 257.39L167.29 258.56M312.43 328.79L310.09 329.96"
            />
            <path
              data-strip=""
              data-f=""
              d="M167.29 258.56L166.48 258.96L309.28 330.36L310.09 329.96Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M167.29 258.56L166.48 258.96M310.09 329.96L309.28 330.36"
            />
            <path
              data-strip=""
              data-f=""
              d="M166.48 258.96L165.45 259.53L308.14 330.88L309.28 330.36Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M166.48 258.96L165.45 259.53M309.28 330.36L308.14 330.88"
            />
            <path
              data-strip=""
              data-f=""
              d="M165.45 259.53L164.52 260.16L306.88 331.34L308.14 330.88Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M165.45 259.53L164.52 260.16M308.14 330.88L306.88 331.34"
            />
            <path
              data-strip=""
              data-f=""
              d="M164.52 260.16L163.72 260.84L305.51 331.74L306.88 331.34Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M164.52 260.16L163.72 260.84M306.88 331.34L305.51 331.74"
            />
            <path
              data-strip=""
              data-f=""
              d="M163.72 260.84L163.04 261.59L304.02 332.08L305.51 331.74Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M163.72 260.84L163.04 261.59M305.51 331.74L304.02 332.08"
            />
            <path
              data-strip=""
              data-f=""
              d="M163.04 261.59L162.50 262.41L302.38 332.35L304.02 332.08Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M163.04 261.59L162.50 262.41M304.02 332.08L302.38 332.35"
            />
            <path
              data-strip=""
              data-f=""
              d="M162.50 262.41L162.13 263.31L300.58 332.54L302.38 332.35Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M162.50 262.41L162.13 263.31M302.38 332.35L300.58 332.54"
            />
            <path
              data-strip=""
              data-f=""
              d="M162.13 263.31L161.97 264.32L298.55 332.61L300.58 332.54Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M162.13 263.31L161.97 264.32M300.58 332.54L298.55 332.61"
            />
            <path
              data-strip=""
              data-f=""
              d="M161.97 264.32L162.13 265.49L296.22 332.54L298.55 332.61Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M161.97 264.32L162.13 265.49M298.55 332.61L296.22 332.54"
            />
            <path
              data-strip=""
              data-f=""
              d="M162.13 265.49L162.83 266.92L293.35 332.19L296.22 332.54Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M162.13 265.49L162.83 266.92M296.22 332.54L293.35 332.19"
            />
            <path
              data-strip=""
              data-f=""
              d="M162.83 266.92L166.48 269.84L287.52 330.36L293.35 332.19Z"
            />
            <path
              data-strip=""
              data-e=""
              d="M162.83 266.92L166.48 269.84M293.35 332.19L287.52 330.36M166.48 269.84L287.52 330.36"
            />
          </g>
          <g data-hill="" style={m('translate(-5.49px,-7.79px)')}>
            <path className="EA3ZjawV" d="M372.35 116.85L439.50 150.43" data-part="rows" />
          </g>
          <g data-hill="" style={m('translate(-3.73px,-5.63px)')}>
            <path className="EA3ZjawV" d="M364.70 134.68L424.20 164.43" data-part="rows" />
          </g>
          <g data-hill="" style={m('translate(-1.96px,-3.08px)')}>
            <path className="EA3ZjawV" d="M357.05 158.76L408.90 184.69" data-part="rows" />
          </g>
          <g data-hill="" style={m('translate(-8.04px,-9.88px)')}>
            <path
              className="XFfFlFdD stroke-blue-500 opacity-0 transition-opacity duration-100 [stroke-dashoffset:1] group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-hover:[transition:stroke-dashoffset_0.45s_cubic-bezier(0.22,1,0.36,1)_var(--d)]"
              d="M447.32 153.55L447.32 157.65L461.60 156.28"
              data-tick="true"
              pathLength="1"
              strokeDasharray="1 1"
              strokeLinecap="round"
              strokeWidth="1.4"
              style={delay('0.3s')}
            />
          </g>
          <g data-hill="" style={m('translate(-6.27px,-8.58px)')}>
            <path
              className="XFfFlFdD stroke-blue-500 opacity-0 transition-opacity duration-100 [stroke-dashoffset:1] group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-hover:[transition:stroke-dashoffset_0.45s_cubic-bezier(0.22,1,0.36,1)_var(--d)]"
              d="M432.02 167.22L432.02 172.90L446.30 167.97"
              data-tick="true"
              pathLength="1"
              strokeDasharray="1 1"
              strokeLinecap="round"
              strokeWidth="1.4"
              style={delay('0.5800000000000001s')}
            />
          </g>
          <g data-hill="" style={m('translate(-4.51px,-6.65px)')}>
            <path
              className="XFfFlFdD stroke-blue-500 opacity-0 transition-opacity duration-100 [stroke-dashoffset:1] group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-hover:[transition:stroke-dashoffset_0.45s_cubic-bezier(0.22,1,0.36,1)_var(--d)]"
              d="M416.72 187.26L416.72 194.03L431.00 186.53"
              data-tick="true"
              pathLength="1"
              strokeDasharray="1 1"
              strokeLinecap="round"
              strokeWidth="1.4"
              style={delay('0.8600000000000001s')}
            />
          </g>

          <g data-hill="" style={m('translate(-5.55px,-7.85px)')}>
            <text
              className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
              data-part="decided"
              fontSize="1"
              letterSpacing="0.12"
              style={delay('0.3s')}
              transform="matrix(7.480 3.740 -7.480 2.446 381.700 109.795)"
            >
              DECIDED
            </text>
          </g>
          <path
            className="h6rlFwOt"
            d="M221.90 243.15L340.90 302.65M263.38 304.01L302.48 323.56M259.30 306.05L286.50 319.65"
          />
          <path
            className="QLrCog9f stroke-nones fill-foreground/45!"
            d="M250.80 276.30L253.87 277.83L250.80 279.37L247.73 277.83ZM254.54 278.17L257.61 279.70L254.54 281.24L251.47 279.70ZM258.28 280.04L261.35 281.57L258.28 283.11L255.21 281.57ZM265.76 283.78L268.83 285.31L265.76 286.85L262.69 285.31ZM273.24 287.52L276.31 289.05L273.24 290.59L270.17 289.05ZM247.06 278.17L250.13 279.70L247.06 281.24L243.99 279.70ZM254.54 281.91L257.61 283.44L254.54 284.98L251.47 283.44ZM265.76 287.52L268.83 289.05L265.76 290.59L262.69 289.05ZM269.50 289.39L272.57 290.92L269.50 292.46L266.43 290.92ZM243.32 280.04L246.39 281.57L243.32 283.11L240.25 281.57ZM247.06 281.91L250.13 283.44L247.06 284.98L243.99 283.44ZM250.80 283.78L253.87 285.31L250.80 286.85L247.73 285.31ZM258.28 287.52L261.35 289.05L258.28 290.59L255.21 289.05ZM262.02 289.39L265.09 290.92L262.02 292.46L258.95 290.92ZM250.80 287.52L253.87 289.05L250.80 290.59L247.73 289.05ZM258.28 291.26L261.35 292.79L258.28 294.33L255.21 292.79ZM235.84 283.78L238.91 285.31L235.84 286.85L232.77 285.31ZM239.58 285.65L242.65 287.18L239.58 288.72L236.51 287.18ZM247.06 289.39L250.13 290.92L247.06 292.46L243.99 290.92ZM250.80 291.26L253.87 292.79L250.80 294.33L247.73 292.79ZM254.54 293.13L257.61 294.66L254.54 296.20L251.47 294.66ZM258.28 295.00L261.35 296.53L258.28 298.07L255.21 296.53ZM235.84 287.52L238.91 289.05L235.84 290.59L232.77 289.05ZM239.58 289.39L242.65 290.92L239.58 292.46L236.51 290.92ZM247.06 293.13L250.13 294.66L247.06 296.20L243.99 294.66ZM254.54 296.87L257.61 298.40L254.54 299.94L251.47 298.40ZM228.36 287.52L231.43 289.05L228.36 290.59L225.29 289.05ZM235.84 291.26L238.91 292.79L235.84 294.33L232.77 292.79ZM239.58 293.13L242.65 294.66L239.58 296.20L236.51 294.66ZM243.32 295.00L246.39 296.53L243.32 298.07L240.25 296.53ZM247.06 296.87L250.13 298.40L247.06 299.94L243.99 298.40ZM250.80 298.74L253.87 300.27L250.80 301.81L247.73 300.27Z"
          />
          <text
            className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
            fontSize="1"
            letterSpacing="0.12"
            style={delay('1.56s')}
            transform="matrix(7.480 3.740 -7.480 3.740 269.500 300.950)"
          >
            SHIPPED
          </text>

          <text
            className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
            fontSize="1"
            stroke="none"
            opacity="1"
            fontFamily="Arial, sans-serif"
            textAnchor="start"
            paintOrder="normal"
            filter="none"
            transform="matrix(8.160 4.080 -8.160 4.080 243.320 237.540)"
          >
            W1
          </text>

          <text
            fontSize="1"
            className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
            stroke="none"
            opacity="1"
            fontFamily="Arial, sans-serif"
            textAnchor="start"
            paintOrder="normal"
            filter="none"
            transform="matrix(8.160 4.080 -8.160 4.080 285.140 258.450)"
          >
            W2
          </text>

          <text
            fontSize="1"
            className="fill-foreground/45! stroke-none font-sans [transition:fill_0.3s_ease-in] group-hover:fill-blue-500! group-hover:[transition:fill_0.4s_ease-out_var(--d)]"
            stroke="none"
            opacity="1"
            fontFamily="Arial, sans-serif"
            textAnchor="start"
            paintOrder="normal"
            filter="none"
            transform="matrix(8.160 4.080 -8.160 4.080 326.960 279.360)"
          >
            W3
          </text>

          <g>
            <path
              className="fill-white! stroke-foreground/55 [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#eef3fc]! group-hover:stroke-blue-400! group-hover:[d:path('M253.30_190.01L253.44_189.64L253.86_189.33L274.94_178.79L275.56_178.58L276.30_178.51L277.04_178.58L277.66_178.79L298.74_189.33L299.16_189.64L299.30_190.01L299.30_227.85L299.16_228.22L298.74_228.53L277.66_239.07L277.04_239.28L276.30_239.35L275.56_239.28L274.94_239.07L253.86_228.53L253.44_228.22L253.30_227.85Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:fill-[#1a1a1d]! dark:group-hover:fill-[#171c27]!"
              d="M253.30 202.01L253.44 201.64L253.86 201.33L274.94 190.79L275.56 190.58L276.30 190.51L277.04 190.58L277.66 190.79L298.74 201.33L299.16 201.64L299.30 202.01L299.30 227.85L299.16 228.22L298.74 228.53L277.66 239.07L277.04 239.28L276.30 239.35L275.56 239.28L274.94 239.07L253.86 228.53L253.44 228.22L253.30 227.85Z"
              data-part="sil"
              style={delay('0.4s')}
            />
            <path
              className="lo fill-foreground/[0.14]! [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#dbe7fb]! group-hover:stroke-transparent! group-hover:[d:path('M298.74_189.33L299.16_189.64L299.30_190.01L299.16_190.37L298.74_190.69L277.66_201.23L277.04_201.43L276.30_201.51L275.56_201.43L274.94_201.23L253.86_190.69L253.44_190.37L253.30_190.01L253.44_189.64L253.86_189.33L274.94_178.79L275.56_178.58L276.30_178.50L277.04_178.58L277.66_178.79Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:group-hover:fill-[#1c2a47]!"
              d="M298.74 201.33L299.16 201.64L299.30 202.01L299.16 202.37L298.74 202.69L277.66 213.23L277.04 213.43L276.30 213.51L275.56 213.43L274.94 213.23L253.86 202.69L253.44 202.37L253.30 202.01L253.44 201.64L253.86 201.33L274.94 190.79L275.56 190.58L276.30 190.50L277.04 190.58L277.66 190.79Z"
              data-part="top"
              style={delay('0.4s')}
            />
            <path
              className="lo stroke-foreground/10! [transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:[d:path('M276.30_239.75_L276.30_201.91')] group-hover:[transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]!"
              d="M276.30 239.75 L276.30 213.91"
              data-part="edge"
              style={delay('0.4s')}
            />
          </g>
          <g>
            <path
              className="fill-white! stroke-foreground/55 [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#eef3fc]! group-hover:stroke-blue-400! group-hover:[d:path('M295.12_162.55L295.26_162.18L295.68_161.87L316.76_151.33L317.38_151.12L318.12_151.04L318.86_151.12L319.48_151.33L340.56_161.87L340.98_162.18L341.12_162.55L341.12_248.76L340.98_249.13L340.56_249.44L319.48_259.98L318.86_260.19L318.12_260.26L317.38_260.19L316.76_259.98L295.68_249.44L295.26_249.13L295.12_248.76Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:fill-[#1a1a1d]! dark:group-hover:fill-[#171c27]!"
              d="M295.12 182.55L295.26 182.18L295.68 181.87L316.76 171.33L317.38 171.12L318.12 171.04L318.86 171.12L319.48 171.33L340.56 181.87L340.98 182.18L341.12 182.55L341.12 248.76L340.98 249.13L340.56 249.44L319.48 259.98L318.86 260.19L318.12 260.26L317.38 260.19L316.76 259.98L295.68 249.44L295.26 249.13L295.12 248.76Z"
              data-part="sil"
              style={delay('0.9s')}
            />
            <path
              className="lo fill-foreground/[0.14]! [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#dbe7fb]! group-hover:stroke-transparent! group-hover:[d:path('M340.56_161.87L340.98_162.18L341.12_162.55L340.98_162.91L340.56_163.23L319.48_173.77L318.86_173.97L318.12_174.05L317.38_173.97L316.76_173.77L295.68_163.23L295.26_162.91L295.12_162.55L295.26_162.18L295.68_161.87L316.76_151.33L317.38_151.12L318.12_151.04L318.86_151.12L319.48_151.33Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:group-hover:fill-[#1c2a47]!"
              d="M340.56 181.87L340.98 182.18L341.12 182.55L340.98 182.91L340.56 183.23L319.48 193.77L318.86 193.97L318.12 194.05L317.38 193.97L316.76 193.77L295.68 183.23L295.26 182.91L295.12 182.55L295.26 182.18L295.68 181.87L316.76 171.33L317.38 171.12L318.12 171.04L318.86 171.12L319.48 171.33Z"
              data-part="top"
              style={delay('0.9s')}
            />
            <path
              className="lo stroke-foreground/10! [transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:[d:path('M318.12_260.66_L318.12_174.44')] group-hover:[transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]!"
              d="M318.12 260.66 L318.12 194.44"
              data-part="edge"
              style={delay('0.9s')}
            />
          </g>
          <g>
            <path
              className="fill-white! stroke-foreground/55 [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#eef3fc]! group-hover:stroke-blue-400! group-hover:[d:path('M336.94_117.32L337.08_116.95L337.50_116.64L358.58_106.10L359.20_105.89L359.94_105.81L360.68_105.89L361.30_106.10L382.38_116.64L382.80_116.95L382.94_117.32L382.94_269.67L382.80_270.04L382.38_270.35L361.30_280.89L360.68_281.10L359.94_281.17L359.20_281.10L358.58_280.89L337.50_270.35L337.08_270.04L336.94_269.67Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:fill-[#1a1a1d]! dark:group-hover:fill-[#171c27]!"
              d="M336.94 145.32L337.08 144.95L337.50 144.64L358.58 134.10L359.20 133.89L359.94 133.81L360.68 133.89L361.30 134.10L382.38 144.64L382.80 144.95L382.94 145.32L382.94 269.67L382.80 270.04L382.38 270.35L361.30 280.89L360.68 281.10L359.94 281.17L359.20 281.10L358.58 280.89L337.50 270.35L337.08 270.04L336.94 269.67Z"
              data-part="sil"
              style={delay('1.4s')}
            />
            <path
              className="lo fill-foreground/[0.14]! [transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1),fill_0.6s_cubic-bezier(0.22,1,0.36,1),d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:fill-[#dbe7fb]! group-hover:stroke-transparent! group-hover:[d:path('M382.38_116.64L382.80_116.95L382.94_117.32L382.80_117.68L382.38_118.00L361.30_128.53L360.68_128.74L359.94_128.82L359.20_128.74L358.58_128.53L337.50_118.00L337.08_117.68L336.94_117.32L337.08_116.95L337.50_116.64L358.58_106.10L359.20_105.89L359.94_105.81L360.68_105.89L361.30_106.10Z')] group-hover:[transition:stroke_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),fill_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d),d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]! dark:group-hover:fill-[#1c2a47]!"
              d="M382.38 144.64L382.80 144.95L382.94 145.32L382.80 145.68L382.38 146.00L361.30 156.53L360.68 156.74L359.94 156.82L359.20 156.74L358.58 156.53L337.50 146.00L337.08 145.68L336.94 145.32L337.08 144.95L337.50 144.64L358.58 134.10L359.20 133.89L359.94 133.81L360.68 133.89L361.30 134.10Z"
              data-part="top"
              style={delay('1.4s')}
            />
            <path
              className="lo stroke-foreground/10! [transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)]! group-hover:[d:path('M359.94_281.57_L359.94_129.22')] group-hover:[transition:d_0.6s_cubic-bezier(0.22,1,0.36,1)_var(--d)]!"
              d="M359.94 281.57 L359.94 157.22"
              data-part="edge"
              style={delay('1.4s')}
            />
          </g>
        </g>
      </g>
    </svg>
  )
}
