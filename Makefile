.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara2085 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara2085 demo

grafico:
	./bin/ara2085 grafico > assets/grafico.svg

serve:
	./bin/ara2085 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara2085 grafico > /tmp/ara2085-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2085-grafico-check.svg
	./bin/ara2085 demo > /dev/null
	./bin/ara2085 plan exemplo/methods.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
