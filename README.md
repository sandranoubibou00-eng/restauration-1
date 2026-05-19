DIGITAL MARKET@DESKTOP-7P9T2RO MINGW64 ~/Desktop/reatauration-1/gastroapp (main)
$ git pull origin main --allow-unrelated-histories
remote: Enumerating objects: 3, done.
remote: Counting objects: 100% (3/3), done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
Unpacking objects: 100% (3/3), 864 bytes | 6.00 KiB/s, done.
From https://github.com/sandranoubibou00-eng/restauration-1
 * branch            main       -> FETCH_HEAD
 + 26d22d5...fae1295 main       -> origin/main  (forced update)
Auto-merging README.md
CONFLICT (add/add): Merge conflict in README.md
Automatic merge failed; fix conflicts and then commit the result.

DIGITAL MARKET@DESKTOP-7P9T2RO MINGW64 ~/Desktop/reatauration-1/gastroapp (main|MERGING)
$ git push origin main
To https://github.com/sandranoubibou00-eng/restauration-1.git
 ! [rejected]        main -> main (non-fast-forward)
error: failed to push some refs to 'https://github.com/sandranoubibou00-eng/restauration-1.git'
hint: Updates were rejected because the tip of your current branch is behind
hint: its remote counterpart. If you want to integrate the remote changes,
hint: use 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.

DIGITAL MARKET@DESKTOP-7P9T2RO MINGW64 ~/Desktop/reatauration-1/gastroapp (main|MERGING)
$ git remote -v
origin  https://github.com/sandranoubibou00-eng/restauration-1.git (fetch)
origin  https://github.com/sandranoubibou00-eng/restauration-1.git (push)

DIGITAL MARKET@DESKTOP-7P9T2RO MINGW64 ~/Desktop/reatauration-1/gastroapp (main|MERGING)
$
