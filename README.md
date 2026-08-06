# ts-color

Open library for color variables management, conversions and generation written i TypeScirpt.
This library is primarily focused on operations on colors such as: converting to different formats, mixing, creating palettes anddynamic coloring based on external values.

## Usage

Since ts-color is an open non-compiled library, the core directory has to be directly copied into the project in order to access the features.

> **All** files from core directory **must** be copied. Otheriwse the library will malfunction and may result in compilation error.

## Demo & Tests

To initialize a demo, copy all of the files in this repository.

Run `npm install --legacy-peer-deps` to install all required packages.

Run `npm start` to run a demo.

This library contains also a set of unit tests. Run `npm test` to check unit test results.

## Features

### 1. [core/utils.ts](core/utils.ts)

This file contains helper methods for other classes in this library, but can also be used externally. Use by importing `ColorUtils` class.

```ts
/**
 * Cap `value` between `min` and `max` (inclusive)
 * @param value
 * @param min
 * @param max
 */
static capValue(value: number, min: number, max: number);
```

```ts
/**
 * Normalize values in RGB(A) object to `<0,255>` (Alpha `<0.0,1.0>`)
 * @param param0 RGB(A) object
 */
static normalizeRGBA({ r, g, b, a = 1.0 }: IRGBA);
```

```ts
/**
 * Normalize values in HSL(A) object to H: `<0,360>`,
 * S,L: `<0.0,1.0>` (Alpha `<0.0,1.0>`)
 * @param param0 HSL(A) object
 */
static normalizeHSLA({ h, s, l, a = 1.0 }: IHSLA);
```

```ts
/**
 * Combine `values` using selected `method`
 * @param values
 * @param method
 * @note If method is set to `sub` values are subtracted from the first one.
 */
static combineValues(values: number[], method: AlphaCombineMethod)
```

### 2. [core/converter.ts](core/converter.ts)

This file contains methods, which convert colors in different formats. Use by importing `ColorConverter` class.

```ts
/**
 * Convert color hexadecimal representation `hexStr` to RGBA object.
 * @note When alpha is not provided, it is `1.0` by default
 * @param hexStr Accepts: `#0123456`, `#012345678` or `#fff`. `#` is optional.
 * @returns RGBA object
 * @throws Conversion error for invalid hex representations
 */
static hexStringToRGBA(hexString: string);
```

```ts
/**
 * Convert color RGB(A) object to hexadecimal representation.
 * @note When alpha is not provided, it is `1.0` by default
 * @param param0 RGB(A) object
 * @param options Hex string options
 */
static rgbaToHexString({ r, g, b, a = 1.0 }: IRGBA, options?: IHexStringOptions);
```

```ts
/**
 * Convert color `rgb(r,g,b)` or `rgba(r,g,b,a)` string to RGBA object.
 * @note When alpha is not provided, it is `1.0` by default
 * @param rgbaString Accepts: `rgb(0,0,0)`, `rgba(0,0,0,1.0)`. 1 space after commas is allowed.
 * @returns RGBA object
 * @throws Conversion error for invalid rgba representations
 */
static rgbaStringToRGBA(rgbaString: string);
```

```ts
/**
 * Convert color RGB(A) object to `rgb(r,g,b)` or `rgba(r,g,b,a)` string.
 * @param param0 RGB(A) object
 * @param options RGBA string options
 */
static rgbaToString({ r, g, b, a = 1.0 }: IRGBA, options?: IRGBAStringOptions);
```

```ts
/**
 * Convert RGB(A) object to HSLA object
 * @param param0 RGB(A) object
 */
static rgbaToHSLA({ r, g, b, a = 1.0 }: IRGBA);
```

```ts
/**
 * Convert HSL(A) object to RGBA object
 * @param param0 HSL(A) object
 */
static hslaToRGBA({ h, s, l, a = 1.0 }: IHSLA);
```

```ts
/**
 * Convert color HSL(A) object to `hsl(h,s%,l%)` or `hsla(h,s%,l%,a)` string.
 * @param param0 HSL(A) object
 * @param options HSLA string Options
 */
static hslaToString({ h, s, l, a = 1.0 }: IHSLA, options?: IHSLAStringOptions);
```

```ts
/**
 * Convert RGB(A) object to 32-bit integer
 * @note Bit allocation `RRRRRRRR GGGGGGGG BBBBBBBB AAAAAAAA`
 * @param param0 RGB(A) object
 */
static rgbaToInt32({ r, g, b, a = 1.0 }: IRGBA);
```

```ts
/**
 * Convert 32-bit integer to RGBA object
 * @note Bit allocation `RRRRRRRR GGGGGGGG BBBBBBBB AAAAAAAA`
 * @param value 32-bit color value
 */
static int32ToRGBA(value: number);
```

### 3. [core/index.ts](core/index.ts)

This file contains main `Color`, with which you can create new color instances and perform operations.

```ts
/**
 * Empty color constructor. Black by default
 */
constructor();
/**
 * Create new color using HEX color
 * @param hexString
 */
constructor(hexString: string);
/**
 * Create new color using RGB(A) values in range `<0, 255>` (`A = <0.0, 1.0>`)
 */
constructor(r: number, g: number, b: number, a?: number);
```

```ts
/**
 * Return HEX representation of the color
 * @param options HEX string options
 * @returns HEX string
 */
this.toHexString(options?: IHexStringOptions);
```

```ts
/**
 * Return RGB(A) represntation of the color
 * @param options RGBA string options
 * @returns `rgb(r,g,b)` or `rgba(r,g,b,a)` string
 */
this.toRGBString(options?: IRGBAStringOptions)
```

```ts
/**
 * Return HSLA represntation of the color
 */
this.toHSLA();
```

```ts
/**
 * Return HSL(A) represntation of the color
 * @param options HSLA string options
 * @returns `hsl(h,s%,l%)` or `hsla(h,s%,l%,a)` string
 */
this.toHSLString(options?: IHSLAStringOptions);
```

```ts
/**
 * Compute color brightness
 * @returns HSL Lightness value in range `<0.0, 1.0>`
 */
this.brightness();
```

```ts
/**
 * Compute color intensity
 * @returns Color psychic intensity in range `<0.0, 1.0>`
 */
this.intensity();
```

```ts
/**
 * Increment values of RGB `channels` by a `modifier` value.
 * @param modifier Increment value `<0,255>`. Negative value will result in decrementation.
 * @param channels Select channels to increment. Default `rgb`.
 * @returns
 */
this.incrementRGB(modifier: number, channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Decrement values of RGB `channels` by a `modifier` value.
 * @param modifier Decrement value `<0,255>`. Negative value will result in incrementation.
 * @param channels Select channels to decrement. Default `rgb`.
 * @returns
 */
this.decrementRGB(modifier: number, channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Invert color in RGB space. Subtracts `255` from each selected channel.
 * @param channels Select channels to invert. Default `rgb`.
 * @returns
 */
this.invertRGB(channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Increment alpha channel value of a color object.
 * @param modifier Increment value `<0.0,1.0>`. Negative value will result in decrementation.
 * @returns
 */
this.incrementAlpha(modifier: number);
```

```ts
/**
 * Decrement alpha channel value of a color object.
 * @param modifier Decrement value `<0.0,1.0>`. Negative value will result in incrementation.
 * @returns
 */
this.decrementAlpha(modifier: number);
```

### 4. [core/math.ts](core/math.ts)

This file contains `ColorMath` class which includes mathematical operations methods on colors.

```ts
/**
 * Increment values of RGB `channels` by a `modifier` value.
 * @param param0 RGB(A) object
 * @param modifier Increment value `<0,255>`. Negative value will result in decrementation.
 * @param channels Select channels to increment. Default `rgb`.
 */
static incrementRGB({ r, g, b, a = 1.0 }: IRGBA, modifier: number, channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Decrement values of RGB `channels` by a `modifier` value.
 * @param param0 RGB(A) object
 * @param modifier Decrement value `<0,255>`. Negative value will result in incrementation.
 * @param channels Select channels to decrement. Default `rgb`.
 */
static decrementRGB({ r, g, b, a = 1.0 }: IRGBA, modifier: number, channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Invert color in RGB space. Subtracts `255` from each selected channel.
 * @param param0 RGB(A) object
 * @param channels Select channels to invert. Default `rgb`.
 */
static invertRGB({ r, g, b, a = 1.0 }: IRGBA, channels: IRGBApplyChannel = 'rgb');
```

```ts
/**
 * Increment alpha channel value of a color object.
 * @param colorObj RGB(A) or HSL(A) object
 * @param modifier Increment value `<0.0,1.0>`. Negative value will result in decrementation.
 */
static incrementAlpha(colorObj: IRGBA | IHSLA, modifier: number);
```

```ts
/**
 * Decrement alpha channel value of a color object.
 * @param colorObj RGB(A) or HSL(A) object
 * @param modifier Decrement value `<0.0,1.0>`. Negative value will result in incrementation.
 */
static decrementAlpha(colorObj: IRGBA | IHSLA, modifier: number);
```

```ts
/**
 * Combine RGB(A) `colors` using specified `method`
 * @param colors List of RGB(A) colors to mix
 * @param method Aggregation method
 * @param options Channel overrides, alpha method override
 * @note If method is set to `sub` values are subtracted from the first one.
 */
static combineRGB(colors: IRGBA[], method: ColorCombineMethod, options?: ICombineRGBOptions);
```

```ts
/**
 * Combine RGB(A) `colors` using weighted average
 * @param colorsWithWeights List of RGB(A) colors to mix with additional `weight` property.
 * @note If sum of weights is 0 or list is empty, method will return transparent black.
 */
static weightedAverageRGB(colorsWithWeights: IRGBAWithWeight[]);
```

```ts
/**
 * Generate color palette between `begin` and `end` color with `noOfColors` colors.
 * @param begin Begin color (inclusive)
 * @param end End color (inclusive)
 * @param noOfColors Number of colors (including begin and end) `<2,256>`
 */
static colorPaletteRGB(begin: IRGBA, end: IRGBA, noOfColors: number);
```

```ts
/**
 * Get interpolated RGB(A) color by `breakpoints` for `value`
 * @param breakpoints Breakpoints list containg color with assigned value.
 * If it's empty, color will be black.
 * If it has exactly 1 element, result will be the color of that element.
 * @param value Value to calculate target color for.
 * @param options Interpolation out of bounds options.
 * @returns Interpolated color
 */
static interpolateRGBByValue(breakpoints: IRGBAWithValue[], value: number, options?: IInterpolateRGBOptions);
```

```ts
/**
 * Generate multi-color palette using `colors` as evenly-spaced breakpoints with `noOfColors` colors.
 * @param colors List of colors to use as breakpoints.
 * @param noOfColors Number of colors (including the input colors) `<colors.length,256>`
 * @returns Multi-color palette with `noOfColors` colors dirsitributed evenly.
 */
static multiColorPaletteRGB(colors: IRGBA[], noOfColors: number);
```

### 5. [core/constants.ts](core/constants.ts)

This file exposes base colors and palettes as RGBA objects.

```ts
// Base colors
export const COLOR_RGBA_0: IRGBA; // Transparent black
export const COLOR_BLACK: IRGBA;
export const COLOR_WHITE: IRGBA;
export const COLOR_RED: IRGBA;
export const COLOR_GREEN: IRGBA;
export const COLOR_BLUE: IRGBA;
export const COLOR_CYAN: IRGBA;
export const COLOR_MAGENTA: IRGBA;
export const COLOR_YELLOW: IRGBA;

// Palette based on pure RGB/CMY colors
export const COLOR_BASE;

// Tailwind v4 colors
export const COLOR_TW;
```
