import test from "ava";

import nambari from "../lib";

test("it correctly converts numbers < 10", t => {
  t.is(nambari(1), "moja");
});

test("it correctly converts numbers < 20", t => {
  t.is(nambari(13), "kumi na tatu");
});

test("it correctly converts numbers < 100", t => {
  t.is(nambari(28), "ishirini na nane");
  t.is(nambari(52), "hamsini na mbili");
  t.is(nambari(90), "tisini");
});

test("it joins a final single digit with na after larger units", t => {
  t.is(nambari(101), "mia moja na moja");
  t.is(nambari(1004), "elfu moja na nne");
  t.is(nambari(1209), "elfu moja mia mbili na tisa");
  t.is(nambari(100001), "laki moja na moja");
});

test("it leaves exact hundreds and compound tens unchanged", t => {
  t.is(nambari(100), "mia moja");
  t.is(nambari(121), "mia moja ishirini na moja");
});
