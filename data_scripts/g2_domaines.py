import pandas as pd
import json

dp = pd.read_csv('../RefRomeCsv/unix_cr_gd_dp_v460_utf8.csv')

result = dp.groupby(['code_grand_domaine', 'libelle_grand_domaine'])['code_rome'] \
           .count().reset_index()
result.columns = ['code', 'domaine', 'nb_metiers']
result = result.sort_values('nb_metiers', ascending=False)

with open('../frontend/public/data/g2_domaines.json', 'w', encoding='utf-8') as f:
    json.dump(result.to_dict(orient='records'), f, ensure_ascii=False)

print("✅ g2_domaines.json généré")