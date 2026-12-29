import recommendations from './recommendations';

export default `
§ plugin.team_types.sidebar: Jenis tugas
§ plugin.team_types.title: Statistik menurut jenis tugas
§ plugin.team_types.description: *Kontribusi pribadi* dihitung menurut jumlah commit, bukan volume baris atau file yang diubah. Karena itu sebaiknya juga melihat bagian «Analisis file» untuk menilai skala perubahan.
§ plugin.team_types.type: Jenis pekerjaan
§ plugin.team_types.unknown: tidak diketahui
§ plugin.team_types.tasks: Tugas
§ plugin.team_types.tasksSmall: tugas
§ plugin.team_types.days: Hari
§ plugin.team_types.daysSmall: hari
§ plugin.team_types.authorsDays: Hari-orang
§ plugin.team_types.commits: Commit
§ plugin.team_types.authors: Kontribusi pribadi
${recommendations}
`;
