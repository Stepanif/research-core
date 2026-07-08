# M8Z-D6A-R2B-T001 Test Results

## Environment
Command: python --version
Python 3.13.7

## python -m pip install --upgrade pip
Started: 2026-07-08T15:59:09.9241220-04:00
Requirement already satisfied: pip in c:\users\filip\appdata\local\programs\python\python313\lib\site-packages (25.2)
Collecting pip
  Using cached pip-26.1.2-py3-none-any.whl.metadata (4.6 kB)
Using cached pip-26.1.2-py3-none-any.whl (1.8 MB)
Installing collected packages: pip
  Attempting uninstall: pip
    Found existing installation: pip 25.2
    Uninstalling pip-25.2:
      Successfully uninstalled pip-25.2
Successfully installed pip-26.1.2
ExitCode: 0
Finished: 2026-07-08T15:59:13.3834274-04:00

## python -m pip install -e ".[dev]" -c requirements-ci.txt
Started: 2026-07-08T15:59:13.3853396-04:00
Obtaining file:///C:/Users/Filip/Desktop/Repos/research-core
  Installing build dependencies: started
  Installing build dependencies: finished with status 'done'
  Checking if build backend supports build_editable: started
  Checking if build backend supports build_editable: finished with status 'done'
  Getting requirements to build editable: started
  Getting requirements to build editable: finished with status 'done'
  Preparing editable metadata (pyproject.toml): started
  Preparing editable metadata (pyproject.toml): finished with status 'done'
Requirement already satisfied: pandas>=2.2.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from research-core==0.1.0) (3.0.1)
Requirement already satisfied: pyarrow>=16.0.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from research-core==0.1.0) (23.0.1)
Requirement already satisfied: typer>=0.12.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from research-core==0.1.0) (0.24.1)
Requirement already satisfied: pytest>=8.0.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from research-core==0.1.0) (9.0.2)
Requirement already satisfied: numpy>=1.26.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pandas>=2.2.0->research-core==0.1.0) (2.4.2)
Requirement already satisfied: python-dateutil>=2.8.2 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pandas>=2.2.0->research-core==0.1.0) (2.9.0.post0)
Requirement already satisfied: tzdata in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pandas>=2.2.0->research-core==0.1.0) (2025.3)
Requirement already satisfied: colorama>=0.4 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pytest>=8.0.0->research-core==0.1.0) (0.4.6)
Requirement already satisfied: iniconfig>=1.0.1 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pytest>=8.0.0->research-core==0.1.0) (2.3.0)
Requirement already satisfied: packaging>=22 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pytest>=8.0.0->research-core==0.1.0) (26.0)
Requirement already satisfied: pluggy<2,>=1.5 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pytest>=8.0.0->research-core==0.1.0) (1.6.0)
Requirement already satisfied: pygments>=2.7.2 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from pytest>=8.0.0->research-core==0.1.0) (2.19.2)
Requirement already satisfied: six>=1.5 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from python-dateutil>=2.8.2->pandas>=2.2.0->research-core==0.1.0) (1.17.0)
Requirement already satisfied: click>=8.2.1 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from typer>=0.12.0->research-core==0.1.0) (8.3.1)
Requirement already satisfied: shellingham>=1.3.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from typer>=0.12.0->research-core==0.1.0) (1.5.4)
Requirement already satisfied: rich>=12.3.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from typer>=0.12.0->research-core==0.1.0) (14.3.3)
Requirement already satisfied: annotated-doc>=0.0.2 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from typer>=0.12.0->research-core==0.1.0) (0.0.4)
Requirement already satisfied: markdown-it-py>=2.2.0 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from rich>=12.3.0->typer>=0.12.0->research-core==0.1.0) (4.0.0)
Requirement already satisfied: mdurl~=0.1 in C:\Users\Filip\AppData\Local\Programs\Python\Python313\Lib\site-packages (from markdown-it-py>=2.2.0->rich>=12.3.0->typer>=0.12.0->research-core==0.1.0) (0.1.2)
Building wheels for collected packages: research-core
  Building editable for research-core (pyproject.toml): started
  Building editable for research-core (pyproject.toml): finished with status 'done'
  Created wheel for research-core: filename=research_core-0.1.0-0.editable-py3-none-any.whl size=4850 sha256=f78e997a654c119500152816cd9edb6d8851c290f83a5599df3e285de56b8b28
  Stored in directory: C:\Users\Filip\AppData\Local\Temp\pip-ephem-wheel-cache-n6cyqxmd\wheels\67\d3\0b\582d21b44376588f6489e3e769f8688e40f2a2025797922f56
Successfully built research-core
Installing collected packages: research-core
  Attempting uninstall: research-core
    Found existing installation: research-core 0.1.0
    Uninstalling research-core-0.1.0:
      Successfully uninstalled research-core-0.1.0
Successfully installed research-core-0.1.0
ExitCode: 0
Finished: 2026-07-08T15:59:18.2708227-04:00

## python -m pip freeze | Sort-Object
-e git+https://github.com/Stepanif/Axiom-Symbolic-MVP.git@7c4f7e2b1830e9d54a595d567f53282729383301#egg=axiom_symbolic_mvp
-e git+https://github.com/Stepanif/research-core.git@a5c6f5ff6dccf2fddc70bc920babab2689db8789#egg=research_core
-e git+https://github.com/Stepanif/Volcast-Research.git@cc6cc98f63a73dcfd3ad1e225393c3301e0049ed#egg=volcast_core
annotated-doc==0.0.4
click==8.3.1
colorama==0.4.6
contourpy==1.3.3
cycler==0.12.1
fonttools==4.61.1
git-filter-repo==2.47.0
iniconfig==2.3.0
kiwisolver==1.4.9
markdown-it-py==4.0.0
matplotlib==3.10.8
mdurl==0.1.2
numpy==2.4.2
packaging==26.0
pandas==3.0.1
pillow==11.3.0
pluggy==1.6.0
pyarrow==23.0.1
Pygments==2.19.2
pyparsing==3.3.2
pytest==9.0.2
python-dateutil==2.9.0.post0
PyYAML==6.0.3
rich==14.3.3
shellingham==1.5.4
six==1.17.0
tabulate==0.9.0
typer==0.24.1
tzdata==2025.3
ExitCode: 0

## python -m pytest -q
Started: 2026-07-08T15:59:18.7456803-04:00
........................................................................ [ 46%]
........................................................................ [ 93%]
..........                                                               [100%]
154 passed in 44.07s
ExitCode: 0
Finished: 2026-07-08T16:00:03.0923827-04:00

## targeted golden tests
Command: python -m pytest -q tests/test_baseline_index_golden_fixture_regression.py tests/test_bundle_golden_fixture_regression.py tests/test_golden_fixture_regression.py tests/test_runset_materialize_golden_fixture_regression.py
Started: 2026-07-08T16:00:03.0943337-04:00
....                                                                     [100%]
4 passed in 0.99s
ExitCode: 0
Finished: 2026-07-08T16:00:05.0354813-04:00
