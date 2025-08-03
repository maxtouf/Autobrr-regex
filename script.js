class AutobrrRegexGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.sampleTorrents = [
            // Séries d'animation
            "Witch.Watch.S01E16.MULTi.1080p.WEB-DL.x264-T3KASHi",
            "Rascal.Does.Not.Dream.of.Bunny.Girl.Senpai.S02E01.MULTi.1080p.WEBRip.x265-T3KASHi",
            "Kaiju.No.8.S02E03.MULTi.1080p.WEBRip.x265-T3KASHi",
            "My.Dress-Up.Darling.S02E05.VOSTFR.1080p.WEBRip.x265-ARONA",
            "Rascal.Does.Not.Dream.of.Bunny.Girl.Senpai.S02E05.VOSTFR.1080p.WEBRip.x265-ARONA",
            "Rascal.Does.Not.Dream.of.Bunny.Girl.Senpai.S02E01.MULTi.1080p.CR.WEB.x264-TenmaLand",
            "Kaiju.No.8.S02E03.VOSTFR.1080p.WEBRip.x265-KAF",
            "My.Dress.Up.Darling.S02E02.MULTi.1080p.CR.WEB.x264-TenmaLand",
            "With.You.and.the.Rain.S01E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Private.Tutor.to.the.Duke.s.Daughter.S01E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Bad.Girl.S01E05.SUBFRENCH.1080p.ADN.WEB.x264.AAC-Tsundere-Raws",
            "My.Dress.Up.Darling.S02E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Rascal.Does.Not.Dream.of.Bunny.Girl.Senpai.S02E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Scooped.Up.by.an.S.Rank.Adventurer.S01E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "The.Shy.Hero.and.the.Assassin.Princesses.S01E05.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Kaiju.No.8.S02E03.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "Detective.Conan.S01E1170.SUBFRENCH.1080p.ADN.WEB.x264.AAC-Tsundere-Raws",
            "Anne.Shirley.S01E18.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",
            "YAIBA.Samurai.Legend.S01E17.SUBFRENCH.1080p.ADN.WEB.x264.AAC-Tsundere-Raws",
            "Lord.of.Mysteries.S01E07.SUBFRENCH.1080p.CR.WEB.x264.AAC-Tsundere-Raws",

            // Documentaires
            "Faites.entrer.l.accuse.S19E01.23.01.2019.DOC.FRENCH.720p.WEB.H264-THESYNDICATE",
            "Faites.entrer.l.accuse.S13E06.28.10.2012.DOC.FRENCH.720p.WEB.H264-THESYNDICATE",
            "Les.100.lieux.qu.il.faut.voir.S12E05.03.08.2025.DOC.FRENCH.AD.1080p.WEB.H264-THESYNDICATE",
            "Les.geants.de.l.art-Gustav.Klimt.2025.FR.WEB.1080p.x264",
            "Les.ados.le.sex.et.internet.2020.FRENCH.1080p.WEB.X264",
            "Les.ados.le.sex.et.internet.2020.FRENCH.1080p.WEB.X265",
            "la.vie.en.fluo.-.briller.pour.survivre.2023.FRENCH.1080p.WEB.X265",
            "la.vie.en.fluo.-.briller.pour.survivre.2023.FRENCH.1080p.WEB.X264",
            "la.vie.en.fluo.-.briller.pour.s.unir.2023.FRENCH.1080p.WEB.X265",
            "la.vie.en.fluo.-.briller.pour.s.unir.2023.FRENCH.1080p.WEB.X264",
            "l.invisible.poesie.de.la.nature.2021.FRENCH.1080p.WEB.X264",
            "l.invisible.poesie.de.la.nature.2021.FRENCH.1080p.WEB.X265",
            "Images.de.la.Seconde.Guerre.Mondiale:.La.Guerre.Sous-Marine.3/54.-.2001.FRENCH.Full.DVD.MPEG.2.AC3",
            "la.defonce.des.animaux.2025.FRENCH.1080p.WEB.X264",
            "la.defonce.des.animaux.2025.FRENCH.1080p.WEB.X265",
            "Terre.de.legendes.S01.DOC.FRENCH.2160p.WEB.H265-BOUBA",
            "Crazy.Horse.un.cabaret.nomme.desir.2025.FRENCH.1080p.WEB.X265",
            "Crazy.Horse.un.cabaret.nomme.desir.2025.FRENCH.1080p.WEB.X264",

            // Émissions TV
            "Secret.Story.S13E57.Zone.Secrete.10.FRENCH.1080p.WEB.H264-BTT",
            "Fort.Boyard.S36E05.Association.Gregory.Lemarchal.02.08.2025.FRENCH.1080p.WEB.H264-THESYNDICATE",
            "Sortez-moi.D.ici.Mais.Pas.Tout.De.Suite.S03E07.DOC.FRENCH.1080p.WEB.H264-SiC",

            // Films
            "Dans.Ma.Peau.2002.VOF.Bluray.Remux.2160p.HEVC.HDR10.DV.DTS-HDMA.ZatNik07",
            "Olympus.Has.Fallen.2013.MULTi.VFF.Bluray.Remux.1080p.x264.AVC.DTS-HD",
            "MK.Ultra.2022.VOSTFR.1080p.WEB.AC3.5.1.x264-NOTAG",
            "MK.Ultra.2022.VOSTFR.1080p.WEB.AAC.LC.5.1.x264-NOTAG",
            "Stars.80.2012.VOF.1080p.Blu-ray.AVC.DTS-HD.MA.5.1-NoTag",
            "Olympus.Has.Fallen.2013.MULTi.VFF.Full.DVD.AC3.Mpeg2",
            "Olympus.Has.Fallen.2013.MULTi.VFF.Full.BLURAY.1080p.x264.AVC.DTS-HD",
            "One.Flew.Over.the.Cuckoos.Nest.1975.35th.Anniversary.Edition.MULTi.1080p.Blu-ray.VC-1.DD.5.1-NoTag",
            "The.Exorcism.2024.VFi.1080p.BluRay.mHD.x264.AC3-ROMKENT",
            "L.Assaut.2011.VOF.Full.BLURAY.x264.1080i.AVC.DTS-HD",
            "Les.Fugitifs.1986.VOF.Bluray.1080p.REMUX.AVC.DTS-HDMA-ZezLD",
            "The.DUFF.2015.CUSTOM.MULTi.VF2.1080p.BluRay.X264",
            "The.DUFF.2015.CUSTOM.MULTi.VF2.1080p.BluRay.REMUX.X264",
            "Here.on.Earth.2000.MULTi.Full.DVD.MPEG2.AC3-prem",
            "The.Juror.1996.MULTi.Full.DVD.MPEG2.AC3-prem",
            "My.Oxford.Year.2025.MULTi.2160p.NF.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-SHADOW",
            "There.Will.Be.Blood.2007.MULTi.COMPLETE.BLURAY.iNTERNAL-VEiL",
            "The.Gift.2015.MULTi.1080p.BluRay.DD+5.1.x264-ZiT",
            "La.Valse.du.Gorille.1959.1080p.FRA.Blu-ray.AVC.DTS-HD.MA.2.0-NoTag",
            "Le.Gorille.vous.salue.bien.1958.1080p.FRA.Blu-ray.AVC.DTS-HD.MA.2.0-NoTag"
        ];
    }

    initializeElements() {
        this.keywordsInput = document.getElementById('keywords');
        this.generateBtn = document.getElementById('generateBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.regexOutput = document.getElementById('regexOutput');
        this.matchPreview = document.getElementById('matchPreview');
        this.examplesList = document.getElementById('examplesList');
        
        this.typeCheckboxes = document.querySelectorAll('input[name="type"]');
        this.qualityCheckboxes = document.querySelectorAll('input[name="quality"]');
        this.sourceCheckboxes = document.querySelectorAll('input[name="source"]');
        this.codecCheckboxes = document.querySelectorAll('input[name="codec"]');
        
        this.caseSensitive = document.getElementById('caseSensitive');
        this.exactMatch = document.getElementById('exactMatch');
        this.includeTeam = document.getElementById('includeTeam');
        this.includeYear = document.getElementById('includeYear');
    }

    bindEvents() {
        this.generateBtn.addEventListener('click', () => this.generateRegex());
        this.copyBtn.addEventListener('click', () => this.copyRegex());
        this.keywordsInput.addEventListener('input', () => this.generateRegex());
        
        // Auto-generate on checkbox change
        [...this.typeCheckboxes, ...this.qualityCheckboxes, ...this.sourceCheckboxes, ...this.codecCheckboxes].forEach(checkbox => {
            checkbox.addEventListener('change', () => this.generateRegex());
        });
        
        [this.caseSensitive, this.exactMatch, this.includeTeam, this.includeYear].forEach(checkbox => {
            checkbox.addEventListener('change', () => this.generateRegex());
        });
    }

    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    normalizeTitle(title) {
        // Remplace les espaces et caractères spéciaux par des patterns flexibles
        return title
            .trim()
            .replace(/\s+/g, '[.\\s_-]*')
            .replace(/[àáâãäå]/gi, '[àáâãäåÀÁÂÃÄÅ]')
            .replace(/[èéêë]/gi, '[èéêëÈÉÊË]')
            .replace(/[ìíîï]/gi, '[ìíîïÌÍÎÏ]')
            .replace(/[òóôõöø]/gi, '[òóôõöøÒÓÔÕÖØ]')
            .replace(/[ùúûü]/gi, '[ùúûüÙÚÛÜ]')
            .replace(/[ÿý]/gi, '[ÿýŸÝ]')
            .replace(/ç/gi, '[çÇ]')
            .replace(/ñ/gi, '[ñÑ]');
    }

    getSelectedValues(checkboxes) {
        return Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
    }

    generateRegex() {
        const keywords = this.keywordsInput.value.trim();
        if (!keywords) {
            this.regexOutput.value = '';
            this.updatePreview('');
            this.updateExamples('');
            return;
        }

        const selectedTypes = this.getSelectedValues(this.typeCheckboxes);
        const selectedQualities = this.getSelectedValues(this.qualityCheckboxes);
        const selectedSources = this.getSelectedValues(this.sourceCheckboxes);
        const selectedCodecs = this.getSelectedValues(this.codecCheckboxes);

        let regexParts = [];
        
        // Titre normalisé
        const normalizedTitle = this.exactMatch.checked 
            ? this.escapeRegex(keywords).replace(/\s+/g, '[.\\s_-]+')
            : this.normalizeTitle(keywords);
        
        regexParts.push(normalizedTitle);

        // Patterns optionnels
        const optionalParts = [];

        // Saison/Episode pour les séries
        if (selectedTypes.includes('serie')) {
            optionalParts.push('(?:[.\\s_-]*S\\d{1,2}E\\d{1,3})?');
        }

        // Année pour les films et documentaires
        if (this.includeYear.checked || selectedTypes.includes('film') || selectedTypes.includes('docu')) {
            optionalParts.push('(?:[.\\s_-]*\\d{4})?');
        }

        // Type de contenu spécifique
        if (selectedTypes.includes('docu')) {
            optionalParts.push('(?:[.\\s_-]*DOC)?');
        }

        // Qualité
        if (selectedQualities.length > 0) {
            optionalParts.push(`(?:[.\\s_-]*(?:${selectedQualities.join('|')}))?`);
        }

        // Source/Langue
        if (selectedSources.length > 0) {
            const sources = selectedSources.map(s => this.escapeRegex(s)).join('|');
            optionalParts.push(`(?:[.\\s_-]*(?:${sources}))?`);
        }

        // Codec
        if (selectedCodecs.length > 0) {
            optionalParts.push(`(?:[.\\s_-]*(?:${selectedCodecs.join('|')}))?`);
        }

        // Team de release
        if (this.includeTeam.checked) {
            optionalParts.push('(?:[.\\s_-]*[A-Za-z0-9-]+)?');
        }

        // Assemblage final - pattern plus flexible
        const basePattern = regexParts.join('') + optionalParts.join('');
        const flags = this.caseSensitive.checked ? '' : 'i';
        const regex = `/${basePattern}.*/${flags}`;

        this.regexOutput.value = regex;
        this.updatePreview(regex);
        this.updateExamples(regex);
    }

    updatePreview(regexString) {
        if (!regexString) {
            this.matchPreview.innerHTML = '<span class="info-text">Entrez des mots-clés pour voir l\'aperçu</span>';
            return;
        }

        try {
            const regex = new RegExp(regexString.slice(1, regexString.lastIndexOf('/')), regexString.split('/').pop());
            const matches = this.sampleTorrents.filter(torrent => regex.test(torrent));
            
            if (matches.length > 0) {
                this.matchPreview.innerHTML = matches.slice(0, 10).map(match => 
                    `<span class="match">✓ ${match}</span>`
                ).join('\n') + (matches.length > 10 ? `\n<span class="info-text">... et ${matches.length - 10} autres correspondances</span>` : '');
            } else {
                this.matchPreview.innerHTML = '<span class="info-text">Aucune correspondance trouvée dans les exemples</span>';
            }
        } catch (e) {
            this.matchPreview.innerHTML = '<span class="no-match">Erreur dans la regex</span>';
        }
    }

    updateExamples(regexString) {
        if (!regexString) {
            this.examplesList.innerHTML = '<span class="info-text">Les exemples apparaîtront ici</span>';
            return;
        }

        try {
            const regex = new RegExp(regexString.slice(1, regexString.lastIndexOf('/')), regexString.split('/').pop());
            
            const examplesHtml = this.sampleTorrents.slice(0, 20).map(torrent => {
                const matches = regex.test(torrent);
                return `<div class="example-item ${matches ? 'example-match' : 'example-no-match'}">
                    ${matches ? '✓' : '✗'} ${torrent}
                </div>`;
            }).join('');

            const totalMatches = this.sampleTorrents.filter(torrent => regex.test(torrent)).length;
            
            this.examplesList.innerHTML = `
                <div class="info-text">Correspondances: ${totalMatches}/${this.sampleTorrents.length} torrents</div>
                ${examplesHtml}
            `;
        } catch (e) {
            this.examplesList.innerHTML = '<span class="no-match">Erreur dans la regex</span>';
        }
    }

    async copyRegex() {
        const regex = this.regexOutput.value;
        if (!regex) return;

        try {
            await navigator.clipboard.writeText(regex);
            this.copyBtn.textContent = '✓ Copié!';
            this.copyBtn.classList.add('copied');
            
            setTimeout(() => {
                this.copyBtn.textContent = '📋 Copier';
                this.copyBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            // Fallback pour les navigateurs plus anciens
            const textArea = document.createElement('textarea');
            textArea.value = regex;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            this.copyBtn.textContent = '✓ Copié!';
            this.copyBtn.classList.add('copied');
            
            setTimeout(() => {
                this.copyBtn.textContent = '📋 Copier';
                this.copyBtn.classList.remove('copied');
            }, 2000);
        }
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    new AutobrrRegexGenerator();
});