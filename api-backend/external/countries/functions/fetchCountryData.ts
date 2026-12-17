import { REST_COUNTRIES_RESPONSE_FIELDS, REST_COUNTRIES_URL } from '../constants';
import type { CountryLookupResult, CountryPayload } from '../types';

//this function creates the express route for GET /country
//includes both the countryCache and fetchCountryData functions
//it checks the cache, gets the api key from env,
//fetches api data and saves result back to the cache

export async function fetchCountryData(
  code: string,
  apiKey: string,
): Promise<CountryLookupResult> {

  //define api url based on selected country code
  const url = new URL(`${REST_COUNTRIES_URL}/codes.alpha_2/${code}`);

  //set parameters for api call - fields and authorisation
  url.searchParams.set('response_fields', REST_COUNTRIES_RESPONSE_FIELDS);
  url.searchParams.set('api-key', apiKey);

  //attempt api call with returned json
  try {
    const upstream = await fetch(url);
    if (!upstream.ok) {
      return {
        ok: false,
        status: 502,
        error: `REST Countries API responded with ${upstream.status}`,
      };
    }
    const json = await upstream.json();
    const match = json?.data?.objects?.[0];

    //return error if there is no country found for that code
    if (!match) {
      return { ok: false, status: 404, error: `No country found for code "${code}"` };
    }

    //organise json into specific objects
    const { names, codes, capitals, region, subregion, flag, currencies } = match;

    //format flag 
    const cleanFlag =
      flag && (flag.url_svg || flag.url_png)
        ? { url_svg: flag.url_svg, url_png: flag.url_png }
        : undefined;

    //shape payload for the UI
    const payload: CountryPayload = {
      names,
      codes,
      capitals,
      region,
      subregion,
      flag: cleanFlag,
      currencies,
    };
    return { ok: true, data: payload };
  }

  //catch api errors
  catch (err) {
    console.error('Failed to fetch country:', err);
    return { ok: false, status: 502, error: 'Failed to reach REST Countries API' };
  }
}
