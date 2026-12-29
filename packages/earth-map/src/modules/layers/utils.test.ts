/*
 * Copyright 2018-2020 National Geographic Society
 *
 * Use of this software does not constitute endorsement by National Geographic
 * Society (NGS). The NGS name and NGS logo may not be used for any purpose without
 * written permission from NGS.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use
 * this file except in compliance with the License. You may obtain a copy of the
 * License at
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed
 * under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR
 * CONDITIONS OF ANY KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations under the License.
 */

import { getParams } from './utils';

describe('getParams', () => {
  it('retains nested parameters and resolves the environment key of each child', () => {
    const name = 'GATSBY_APP_MAP_TEST_LAYER';
    const previous = process.env[name];
    process.env[name] = 'habitat';
    try {
      const params = getParams([
        { key: 'layer', key_params: [{ key: 'zoom', default: 0 }, { key: name }] },
      ]);
      expect(params).toEqual({ layer: { zoom: 0, [name]: 'habitat' } });
    } finally {
      if (previous === undefined) delete process.env[name];
      else process.env[name] = previous;
    }
  });
});
