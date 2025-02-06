import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
import products from "@/Products/product";
import '@/Styles/singleProduct.css'



import Header from './Header/Header';

const SingleProduct = () => {

    const { id } = useParams();
    const { brand } = useParams();
    const productBrand = products.find(product => product.name == brand)
    const product = (productBrand.types).find(t => t.id == id)

    console.log(product);

   

    return (
        <main className='single-product-content'>
            
            <Header product={product} />

            <main className='main'>
              



            </main>







            <footer className='footer'>

            </footer>

        </main>
    );
}

export default SingleProduct;


<div class="container">
    <div class="row">
        <section class="tabs col-md-12">
            <input id="tab-1" type="radio" name="radio-set" class="tab-selector-1" checked="checked" />
            <label for="tab-1" class="tab-label-1 align-middle col-md-3 col-sm-6"><div>Tab One</div></label>

            <input id="tab-2" type="radio" name="radio-set" class="tab-selector-2" />
            <label for="tab-2" class="tab-label-2 align-middle col-md-3 col-sm-6"><div>Tab Two</div></label>

            <input id="tab-3" type="radio" name="radio-set" class="tab-selector-3" />
            <label for="tab-3" class="tab-label-3 align-middle col-md-3 col-sm-6"><div>Tab Three</div></label>

            <input id="tab-4" type="radio" name="radio-set" class="tab-selector-4 col-md-3" />
            <label for="tab-4" class="tab-label-4 align-middle col-md-3 col-sm-6"><div>Tab Four</div></label>

            <div class="clear-shadow"></div>

            <div class="content col-md-12">
                <div class="content-1">
                    <h3>Tab One</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras consectetur ante leo, ut maximus dui porttitor sed. Mauris eu augue metus. Aenean sit amet velit porta arcu fringilla pulvinar. Sed interdum blandit purus, at porttitor tellus posuere non. Nulla luctus lacus ipsum, et congue ligula faucibus vitae. Sed aliquam nisl vitae ipsum venenatis, sit amet posuere urna consequat. Donec condimentum enim sit amet dolor iaculis molestie. Vivamus iaculis consectetur risus eget tincidunt. Curabitur eget pulvinar purus, quis bibendum turpis. Mauris ut libero pulvinar, vehicula lorem sed, porta libero. Praesent vel eros ac purus viverra fringilla. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.</p>
                </div>
                <div class="content-2">
                    <h3>Tab Two</h3>
                    <p>In dictum tortor ut lectus tincidunt, id feugiat arcu suscipit. Sed blandit risus non lectus bibendum, id sagittis arcu malesuada. Nam eget risus posuere, posuere lacus id, facilisis sapien. Nunc suscipit libero magna, sed pellentesque massa accumsan ut. Integer elit magna, ultrices eget velit quis, hendrerit tincidunt nisl. Aliquam iaculis ipsum sit amet nisi iaculis dapibus. Donec eu neque ut leo egestas rhoncus nec in velit. Curabitur volutpat in arcu sed ultricies. Aenean finibus ut nisl sit amet molestie. Donec efficitur dignissim sem. Vestibulum ac sollicitudin purus. Integer non lacus id ipsum mollis fermentum ac non metus.</p>
                </div>
                <div class="content-3">
                    <h3>Tab Three</h3>
                    <p>Etiam rhoncus ipsum eu nibh vehicula posuere convallis quis lorem. Donec in sem porta, maximus metus id, feugiat purus. Nunc lacus leo, eleifend id dolor et, varius laoreet nisl. Cras posuere, tortor a facilisis cursus, mi nunc pretium lacus, eget volutpat metus felis at metus. Aenean pretium eros lectus, et elementum ex pretium id. Sed velit sem, posuere sed molestie at, aliquet vel nisl. Duis in efficitur quam, et venenatis leo.</p>
                </div>
                <div class="content-4">
                    <h3>Tab Four</h3>
                    <p>Quisque cursus vitae tortor tempor pretium. Curabitur ante ante, blandit eget sagittis nec, bibendum vel leo. Proin lorem libero, scelerisque sit amet mollis et, malesuada vel urna. Quisque faucibus dui id ex tristique, a imperdiet elit ornare. Fusce elementum ultricies nibh, quis venenatis orci feugiat faucibus. Vestibulum purus dolor, placerat sit amet elementum et, sollicitudin suscipit est. Donec sodales arcu augue, eu condimentum orci fermentum imperdiet.</p>
                </div>
            </div>
        </section>
    </div>
</div>