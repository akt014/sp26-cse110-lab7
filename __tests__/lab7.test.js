describe('Basic user flow for Website', () => {
  // First, visit the lab 7 website
  beforeAll(async () => {
    await page.goto('https://cse110-sp25.github.io/CSE110-Shop/');
  });

  // Each it() call is a separate test
  // Here, we check to make sure that all 20 <product-item> elements have loaded
  it('Initial Home Page - Check for 20 product items', async () => {
    console.log('Checking for 20 product items...');

    // Query select all of the <product-item> elements and return the length of that array
    const numProducts = await page.$$eval('product-item', (prodItems) => {
      return prodItems.length;
    });

    // Expect there that array from earlier to be of length 20, meaning 20 <product-item> elements where found
    expect(numProducts).toBe(20);
  });

  // Check to make sure that all 20 <product-item> elements have data in them
  // We use .skip() here because this test has a TODO that has not been completed yet.
  // Make sure to remove the .skip after you finish the TODO. 
  it('Make sure <product-item> elements are populated', async () => {
    console.log('Checking to make sure <product-item> elements are populated...');

    // Start as true, if any don't have data, swap to false
    let allArePopulated = true;

    // Query select all of the <product-item> elements
    const prodItemsData = await page.$$eval('product-item', prodItems => {
      return prodItems.map(item => {
        // Grab all of the json data stored inside
        return data = item.data;
      });
    });

    console.log(`Checking product item 1/${prodItemsData.length}`);

    // Make sure the title, price, and image are populated in the JSON
    firstValue = prodItemsData[0];
    if (firstValue.title.length == 0) { allArePopulated = false; }
    if (firstValue.price.length == 0) { allArePopulated = false; }
    if (firstValue.image.length == 0) { allArePopulated = false; }

    // Expect allArePopulated to still be true
    expect(allArePopulated).toBe(true);

    for (let i = 1; i < prodItemsData.length; i++) {
      console.log('Checking product item ' + (i + 1) + '/' + prodItemsData.length);

      let currItem = prodItemsData[i];
      if (currItem.title.length == 0) { allArePopulated = false; }
      if (currItem.price.length == 0) { allArePopulated = false; }
      if (currItem.image.length == 0) { allArePopulated = false; }
    }
    
    expect(allArePopulated).toBe(true);


  }, 10000);

  // Check to make sure that when you click "Add to Cart" on the first <product-item> that
  // the button swaps to "Remove from Cart"
  it('Clicking the "Add to Cart" button should change button text', async () => {
    console.log('Checking the "Add to Cart" button...');

    const prodItem = await page.$('product-item');

    const shadowRoot = await prodItem.getProperty('shadowRoot');
    const button = await shadowRoot.$('button');

    //click button
    await button.click();

    const buttonTxt = await button.getProperty('innerText');
    const buttonTxtVal = await buttonTxt.jsonValue();

    expect(buttonTxtVal).toBe('Remove from Cart');


  }, 2500);

  // Check to make sure that after clicking "Add to Cart" on every <product-item> that the Cart
  // number in the top right has been correctly updated
  it('Checking number of items in cart on screen', async () => {
    console.log('Checking number of items in cart on screen...');

    const productItems = await page.$$('product-item');
    
    for (let i = 1; i < productItems.length; i++) {
      const button = await productItems[i].evaluateHandle((el) => el.shadowRoot.querySelector('button'));
      await button.click();
    }

    const cartCountText = await page.$eval('#cart-count', el => el.innerText);
    expect(cartCountText).toBe("20");

  }, 10000);

  // Check to make sure that after you reload the page it remembers all of the items in your cart
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    await page.reload();
    const prodItems = await page.$$('product-item');
    
    for(let i = 0; i < prodItems.length; i++) {
      const buttonTxt = await prodItems[i].evaluate((el) => {
        return el.shadowRoot.querySelector('button').innerText;
      });
    expect(buttonTxt).toBe('Remove from Cart');
    }
    const cartCountTxt = await page.$eval('#cart-count', el => el.innerText);
    expect(cartCountTxt).toBe("20");

  }, 10000);

  // Check to make sure that the cart in localStorage is what you expect
  it('Checking the localStorage to make sure cart is correct', async () => {
    console.log('Checking localStorage...');

    const cartData = await page.evaluate(() => {
      return localStorage.getItem('cart');
    });
    expect(cartData).toBe('[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]');
    const cartDataStr = JSON.parse(cartData);
    expect(Array.isArray(cartDataStr)).toBe(true);
    expect(cartDataStr.length).toBe(20);

  });

  // Checking to make sure that if you remove all of the items from the cart that the cart
  // number in the top right of the screen is 0
  it('Checking number of items in cart on screen after removing from cart', async () => {
    console.log('Checking number of items in cart on screen...')

     const prodItems = await page.$$('product-item');

     for(let i = 0; i < prodItems.length; i++) {
      const button = await prodItems[i].evaluateHandle((el) => el.shadowRoot.querySelector('button'));
      await button.click();
     }
     const cartCountTxt = await page.$eval('#cart-count', el => el.innerText);

     expect(cartCountTxt).toBe("0");

  }, 10000);

  // Checking to make sure that it remembers us removing everything from the cart
  // after we refresh the page
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    await page.reload();
    const prodItems = await page.$$('product-item');
    for(let i = 0; i < prodItems.length; i++) {
      const buttonTxt = await prodItems[i].evaluate((el) => {
        return el.shadowRoot.querySelector('button').innerText;
      });
      expect(buttonTxt).toBe('Add to Cart');
    }
    
    const cartCountTxt = await page.$eval('#cart-count', el => el.innerText);
    expect(cartCountTxt).toBe("0");

  }, 10000);

  // Checking to make sure that localStorage for the cart is as we'd expect for the
  // cart being empty
  it('Checking the localStorage to make sure cart is correct', async () => {
    console.log('Checking the localStorage...');

    /**
     **** TODO - STEP 8 **** 
     * At this point he item 'cart' in localStorage should be '[]', check to make sure it is
     * Remember to remove the .skip from this it once you are finished writing this test.
     */
    const cartData = await page.evaluate(() => {
      return localStorage.getItem('cart');
    });
    expect(cartData).toBe('[]');
  });
});
