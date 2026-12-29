# RPA browser automation by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/rpa-browser-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try robotic process automation (RPA) on a four-row invoice batch. Map fields into a sample browser form and see why a row is held before it reaches the form.

![RPA browser automation showing the sample form preview](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20rpa-browser-automation) and mention `rpa-browser-automation`.

## Try the example

Inspect row 4. It repeats INV-28, so the preview is empty. Choose **Fill missing amount** to supply $27 for row 3. Switch the reference mapping to **Batch code** and see why a repeated batch value prevents another row from loading.

The local model trims references, converts them to uppercase and accepts positive whole cents. Only valid rows reserve references. This is a demonstration of field mapping and duplicate detection, not an accounting policy.

Held rows leave the form empty. Only a preview is generated. There is no invoice submission or payment.

This independent example uses fictional data and runs entirely in your browser. It does not control another browser or connect to a real service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/rpa-browser-automation/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate([{ref:"INV-7",cents:1250}])[0].amount); // "12.50"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
