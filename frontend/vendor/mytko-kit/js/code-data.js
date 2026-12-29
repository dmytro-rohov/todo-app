// What the code field knows about its languages (0.28.0): the names of standard CSS properties and at-rules, HTML
// elements (void ones, ones whose end tag may be left out, ones whose content is raw text) and JavaScript words. Data
// only, no DOM: code-tools.js checks code with it, in the browser and on a server alike.

const words = list => new Set(list.trim().split(/\s+/));

// Standard CSS properties and the descriptors of @font-face, @page, @property, @counter-style and
// @font-palette-values (a name missing here is a warning, never an error). Custom properties (--x) and vendor-prefixed
// names (-webkit-x) are always fine and are not listed.
export const CSS_PROPERTIES = words(`
accent-color additive-symbols align-content align-items align-self alignment-baseline all anchor-name anchor-scope
animation animation-composition animation-delay animation-direction animation-duration animation-fill-mode
animation-iteration-count animation-name animation-play-state animation-range animation-range-end animation-range-start
animation-timeline animation-timing-function appearance ascent-override aspect-ratio backdrop-filter backface-visibility
background background-attachment background-blend-mode background-clip background-color background-image
background-origin background-position background-position-x background-position-y background-repeat background-size
base-palette baseline-shift baseline-source bleed block-size border border-block border-block-color border-block-end
border-block-end-color border-block-end-style border-block-end-width border-block-start border-block-start-color
border-block-start-style border-block-start-width border-block-style border-block-width border-bottom
border-bottom-color border-bottom-left-radius border-bottom-right-radius border-bottom-style border-bottom-width
border-collapse border-color border-end-end-radius border-end-start-radius border-image border-image-outset
border-image-repeat border-image-slice border-image-source border-image-width border-inline border-inline-color
border-inline-end border-inline-end-color border-inline-end-style border-inline-end-width border-inline-start
border-inline-start-color border-inline-start-style border-inline-start-width border-inline-style border-inline-width
border-left border-left-color border-left-style border-left-width border-radius border-right border-right-color
border-right-style border-right-width border-spacing border-start-end-radius border-start-start-radius border-style
border-top border-top-color border-top-left-radius border-top-right-radius border-top-style border-top-width
border-width bottom box-decoration-break box-shadow box-sizing break-after break-before break-inside caption-side caret
caret-color caret-shape clear clip clip-path clip-rule color color-interpolation color-interpolation-filters
color-scheme column-count column-fill column-gap column-rule column-rule-color column-rule-style column-rule-width
column-span column-width columns contain contain-intrinsic-block-size contain-intrinsic-height
contain-intrinsic-inline-size contain-intrinsic-size contain-intrinsic-width container container-name container-type
content content-visibility corner-shape counter-increment counter-reset counter-set cursor cx cy d descent-override
direction display dominant-baseline dynamic-range-limit empty-cells fallback field-sizing fill fill-opacity fill-rule
filter flex flex-basis flex-direction flex-flow flex-grow flex-shrink flex-wrap float flood-color flood-opacity font
font-display font-family font-feature-settings font-kerning font-language-override font-optical-sizing font-palette
font-size font-size-adjust font-stretch font-style font-synthesis font-synthesis-position font-synthesis-small-caps
font-synthesis-style font-synthesis-weight font-variant font-variant-alternates font-variant-caps
font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position
font-variation-settings font-weight font-width forced-color-adjust gap grid grid-area grid-auto-columns grid-auto-flow
grid-auto-rows grid-column grid-column-end grid-column-gap grid-column-start grid-gap grid-row grid-row-end
grid-row-gap grid-row-start grid-template grid-template-areas grid-template-columns grid-template-rows
hanging-punctuation height hyphenate-character hyphenate-limit-chars hyphens image-orientation image-rendering
image-resolution inherits initial-letter initial-value inline-size inset inset-area inset-block inset-block-end
inset-block-start inset-inline inset-inline-end inset-inline-start interactivity interpolate-size isolation
justify-content justify-items justify-self left letter-spacing lighting-color line-break line-clamp line-gap-override
line-height line-height-step list-style list-style-image list-style-position list-style-type margin margin-block
margin-block-end margin-block-start margin-bottom margin-inline margin-inline-end margin-inline-start margin-left
margin-right margin-top margin-trim marker marker-end marker-mid marker-start marks mask mask-border mask-border-mode
mask-border-outset mask-border-repeat mask-border-slice mask-border-source mask-border-width mask-clip mask-composite
mask-image mask-mode mask-origin mask-position mask-repeat mask-size mask-type math-depth math-shift math-style
max-block-size max-height max-inline-size max-width min-block-size min-height min-inline-size min-width mix-blend-mode
navigation negative object-fit object-position object-view-box offset offset-anchor offset-distance offset-path
offset-position offset-rotate opacity order orphans outline outline-color outline-offset outline-style outline-width
overflow overflow-anchor overflow-block overflow-clip-margin overflow-inline overflow-wrap overflow-x overflow-y overlay
override-colors overscroll-behavior overscroll-behavior-block overscroll-behavior-inline overscroll-behavior-x
overscroll-behavior-y pad padding padding-block padding-block-end padding-block-start padding-bottom padding-inline
padding-inline-end padding-inline-start padding-left padding-right padding-top page page-break-after page-break-before
page-break-inside paint-order perspective perspective-origin place-content place-items place-self pointer-events
position position-anchor position-area position-try position-try-fallbacks position-try-order position-visibility
prefix print-color-adjust quotes r range reading-flow reading-order resize right rotate row-gap ruby-align
ruby-overhang ruby-position rx ry scale scroll-behavior scroll-initial-target scroll-margin scroll-margin-block
scroll-margin-block-end scroll-margin-block-start scroll-margin-bottom scroll-margin-inline scroll-margin-inline-end
scroll-margin-inline-start scroll-margin-left scroll-margin-right scroll-margin-top scroll-marker-group scroll-padding
scroll-padding-block scroll-padding-block-end scroll-padding-block-start scroll-padding-bottom scroll-padding-inline
scroll-padding-inline-end scroll-padding-inline-start scroll-padding-left scroll-padding-right scroll-padding-top
scroll-snap-align scroll-snap-stop scroll-snap-type scroll-timeline scroll-timeline-axis scroll-timeline-name
scrollbar-color scrollbar-gutter scrollbar-width shape-image-threshold shape-margin shape-outside shape-rendering size
size-adjust speak speak-as src stop-color stop-opacity stroke stroke-dasharray stroke-dashoffset stroke-linecap
stroke-linejoin stroke-miterlimit stroke-opacity stroke-width suffix symbols syntax system tab-size table-layout
text-align text-align-last text-anchor text-autospace text-box text-box-edge text-box-trim text-combine-upright
text-decoration text-decoration-color text-decoration-line text-decoration-skip text-decoration-skip-ink
text-decoration-style text-decoration-thickness text-emphasis text-emphasis-color text-emphasis-position
text-emphasis-style text-indent text-justify text-orientation text-overflow text-rendering text-shadow
text-size-adjust text-spacing-trim text-transform text-underline-offset text-underline-position text-wrap
text-wrap-mode text-wrap-style timeline-scope top touch-action transform transform-box transform-origin
transform-style transition transition-behavior transition-delay transition-duration transition-property
transition-timing-function translate types unicode-bidi unicode-range user-select vector-effect vertical-align
view-timeline view-timeline-axis view-timeline-inset view-timeline-name view-transition-class view-transition-group
view-transition-name visibility white-space white-space-collapse widows width will-change word-break word-spacing
word-wrap writing-mode x y z-index zoom
`);

// At-rules (without "@"); vendor-prefixed ones (@-webkit-keyframes) are always fine.
export const CSS_AT_RULES = words(`
annotation bottom-center bottom-left bottom-left-corner bottom-right bottom-right-corner character-variant charset
container counter-style document font-face font-feature-values font-palette-values import keyframes layer
left-bottom left-middle left-top media namespace ornaments page position-try property right-bottom right-middle
right-top scope starting-style styleset stylistic supports swash top-center top-left top-left-corner top-right
top-right-corner view-transition
`);

// HTML elements (the obsolete ones a pasted page may still have included: they are not typing mistakes).
export const HTML_ELEMENTS = words(`
a abbr acronym address area article aside audio b base bdi bdo big blink blockquote body br button canvas caption
center cite code col colgroup data datalist dd del details dfn dialog dir div dl dt em embed fencedframe fieldset
figcaption figure font footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe image img
input ins kbd label legend li link main map mark marquee math menu menuitem meta meter nav nobr noembed noframes
noscript object ol optgroup option output p param picture plaintext portal pre progress q rb rp rt rtc ruby s samp
script search section select selectedcontent slot small source span strike strong style sub summary sup svg table
tbody td template textarea tfoot th thead time title tr track tt u ul var video wbr xmp
`);

// Elements without content or end tag (<br>, <img>): "</br>" is a mistake.
export const HTML_VOID = words("area base br col embed hr img input keygen link meta param source track wbr");

// Elements whose end tag may be left out (the browser closes them): never reported as unclosed.
export const HTML_OPTIONAL_END = words(`
body caption colgroup dd dt head html li optgroup option p rb rp rt rtc tbody td tfoot th thead tr
`);

// Elements whose content is not markup: <style> (CSS), <script> (JavaScript or JSON), <textarea> and <title> (text).
export const HTML_RAW = words("script style textarea title");

export const JS_KEYWORDS = words(`
as async await break case catch class const continue debugger default delete do else export extends finally for from
function get if import in instanceof let new of return set static super switch this throw try typeof var void while
with yield
`);

export const JS_LITERALS = words("true false null undefined NaN Infinity");

// After these words a "/" starts a regular expression, not a division.
export const JS_BEFORE_REGEX = words("return typeof instanceof in of new delete void throw case do else yield await");
